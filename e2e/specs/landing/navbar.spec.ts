import { expect, test } from '../../fixtures';

const SERVICES = {
  'AI Development': '/services/ai-development-services',
  'Custom Software Development': '/services/custom-software-development',
  'Mobile App Development': '/services/mobile-app-development',
  'UI UX Design': '/services/user-experience-design',
  'View all services': '/services',
  'Web App Development': '/services/web-app-development',
};

const INDUSTRIES = {
  'Ed Tech': '/industries/edtech',
  'Health Tech': '/industries/healthtech',
  'Prop Tech': '/industries/proptech',
  'View all industries': '/industries',
};

const DESKTOP_SERVICES = {
  'AI Development': '/services/ai-development-services',
  'Custom Software Development': '/services/custom-software-development',
  'Mobile App Development': '/services/mobile-app-development',
  'UI UX Design': '/services/user-experience-design',
  'Web App Development': '/services/web-app-development',
};

const DESKTOP_INDUSTRIES = {
  Edtech: '/industries/edtech',
  Healthtech: '/industries/healthtech',
  Proptech: '/industries/proptech',
};

test.describe('navbar on desktop', () => {
  test.beforeEach(async ({ navbarPage, page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await navbarPage.goto();
  });

  test('hovering What we do lists every service', async ({ navbarPage }) => {
    await navbarPage.hoverTrigger('What we do');
    await navbarPage.expectPanelLinks(DESKTOP_SERVICES);
    await navbarPage.expectNoPanelLink('View all services');
  });

  test('the preview shows the first service and follows the hovered one', async ({
    navbarPage,
  }) => {
    await navbarPage.hoverTrigger('What we do');
    await navbarPage.expectPreview('Dashboards, portals and SaaS');
    await navbarPage.panelLink('AI Development').hover();
    await navbarPage.expectPreview('Agents and copilots wired into your real data');
  });

  test('ArrowDown on a trigger opens the panel and moves through its links', async ({
    navbarPage,
  }) => {
    await navbarPage.focusTriggerAndPressArrowDown('What we do');
    await expect(navbarPage.panelLink('Web App Development')).toBeFocused();
    await navbarPage.pressKey('ArrowDown');
    await expect(navbarPage.panelLink('Custom Software Development')).toBeFocused();
    await navbarPage.expectPreview('One system that connects the tools you already run');
  });

  test('hovering Expertise lists every industry and closes the other group', async ({
    navbarPage,
  }) => {
    await navbarPage.hoverTrigger('What we do');
    await navbarPage.hoverTrigger('Expertise');
    await navbarPage.expectPanelLinks(DESKTOP_INDUSTRIES);
    await navbarPage.expectNoPanelLink('View all industries');
    await navbarPage.expectOpen('What we do', false);
  });

  test('the keyboard opens a group and Escape closes it and returns focus', async ({
    navbarPage,
  }) => {
    await expect(async () => {
      await navbarPage.trigger('What we do').focus();
      await navbarPage.pressKey('Enter');
      await navbarPage.expectOpen('What we do', true);
    }).toPass();
    await navbarPage.pressKey('Escape');
    await navbarPage.expectOpen('What we do', false);
    await expect(navbarPage.trigger('What we do')).toBeFocused();
  });

  test('a click outside closes an open group', async ({ navbarPage }) => {
    await navbarPage.hoverTrigger('Expertise');
    await navbarPage.clickOutside();
    await navbarPage.expectOpen('Expertise', false);
  });

  test('Our work links to the portfolio page on this site', async ({ navbarPage }) => {
    await expect(navbarPage.ourWork).toHaveAttribute('href', '/our-work');
    await expect(navbarPage.ourWork).not.toHaveAttribute('target', '_blank');
  });

  test('a service link opens its page', async ({ navbarPage }) => {
    await navbarPage.hoverTrigger('What we do');
    await navbarPage.panelLink('AI Development').click();
    await navbarPage.expectPath('/services/ai-development-services');
  });
});

test.describe('navbar on mobile', () => {
  test.beforeEach(async ({ navbarPage, page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await navbarPage.goto();
    await navbarPage.openMobileMenu();
  });

  test('a group expands in place and shows its links', async ({ navbarPage }) => {
    await navbarPage.mobileGroup('What we do').click();
    await navbarPage.expectMobileLinks(SERVICES);
  });

  test('opening another group collapses the first', async ({ navbarPage }) => {
    await navbarPage.mobileGroup('What we do').click();
    await navbarPage.mobileGroup('Expertise').click();
    await navbarPage.expectMobileLinks(INDUSTRIES);
    await expect(navbarPage.mobileGroup('What we do')).toHaveAttribute('aria-expanded', 'false');
  });

  test('choosing a link closes the menu', async ({ navbarPage }) => {
    await navbarPage.mobileGroup('Expertise').click();
    await navbarPage.mobileLink('Ed Tech').click();
    await navbarPage.expectPath('/industries/edtech');
  });
});

test.describe('footer links', () => {
  test.beforeEach(async ({ navbarPage, page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await navbarPage.goto();
  });

  test('clicking What we do opens a popover with every service', async ({ navbarPage }) => {
    await navbarPage.openFooterGroup('What we do');
    await navbarPage.expectFooterPopoverLinks(DESKTOP_SERVICES);
  });

  test('clicking Expertise opens a popover with every industry and Escape closes it', async ({
    navbarPage,
  }) => {
    await navbarPage.openFooterGroup('Expertise');
    await navbarPage.expectFooterPopoverLinks(DESKTOP_INDUSTRIES);
    await navbarPage.pressKey('Escape');
    await navbarPage.expectFooterPopoverClosed();
  });

  test('a popover link opens its page', async ({ navbarPage }) => {
    await navbarPage.openFooterGroup('Expertise');
    await navbarPage.clickFooterPopoverLink('Healthtech');
    await navbarPage.expectPath('/industries/healthtech');
  });
});

test.describe('theme toggle', () => {
  test('flips the whole site between light and dark and remembers the choice', async ({
    navbarPage,
    page,
  }) => {
    await page.emulateMedia({ colorScheme: 'light' });
    await navbarPage.goto();
    await navbarPage.expectTheme('light');
    await navbarPage.toggleTheme('dark');
    await page.reload();
    await navbarPage.expectTheme('dark');
    await navbarPage.toggleTheme('light');
  });

  test('the bar over a white section follows the theme toggle without a scroll', async ({
    navbarPage,
    page,
  }) => {
    await page.emulateMedia({ colorScheme: 'light' });
    await page.goto('/industries/proptech');
    await navbarPage.expectTheme('light');
    await navbarPage.scrollUnderMarkedSection();
    await navbarPage.expectTone('on-light');
    await navbarPage.toggleTheme('dark');
    await navbarPage.expectTone('on-dark');
    await navbarPage.toggleTheme('light');
    await navbarPage.expectTone('on-light');
  });
});

test.describe('navbar on scroll', () => {
  test.beforeEach(async ({ navbarPage, page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await navbarPage.goto();
  });

  test('hides while scrolling down and returns when scrolling up', async ({ navbarPage }) => {
    await navbarPage.expectHidden(false);
    await navbarPage.scrollDownUntilHidden();
    await navbarPage.scrollBy(-300);
    await navbarPage.expectHidden(false);
  });

  test('stays visible while a menu panel is open', async ({ navbarPage }) => {
    await navbarPage.scrollDownUntilHidden();
    await navbarPage.scrollBy(-300);
    await navbarPage.hoverTrigger('What we do');
    await navbarPage.scrollBy(600);
    await navbarPage.expectHidden(false);
  });
});
