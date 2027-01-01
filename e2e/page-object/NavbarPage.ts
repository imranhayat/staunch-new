import { expect, type Locator, type Page } from '@playwright/test';

import { BasePage } from './BasePage';

export class NavbarPage extends BasePage {
  readonly desktopNav = this.page.getByRole('navigation', { name: 'Primary' });
  readonly menuButton = this.page.getByRole('button', { name: /menu/i });
  readonly menuDialog = this.page.getByRole('dialog');
  readonly themeToggle = this.page
    .getByRole('switch', { name: 'Dark mode' })
    .filter({ visible: true });
  readonly footerNav = this.page.getByRole('navigation', { name: 'Footer' });
  readonly bar = this.page.getByRole('banner').locator('> div').first();
  readonly ourWork = this.desktopNav.getByRole('link', { name: 'Our work' });

  readonly header = this.page.getByRole('banner');

  constructor(page: Page) {
    super(page);
  }

  async scrollBy(y: number) {
    await this.page.mouse.wheel(0, y);
  }

  /** Hydration comes after the server render, so a wheel turn before it is not seen; keep scrolling until the bar hides. */
  async scrollDownUntilHidden() {
    await expect(async () => {
      await this.scrollBy(400);
      await expect(this.header).toHaveAttribute('data-nav-hidden', 'true', { timeout: 500 });
    }).toPass();
  }

  async expectHidden(hidden: boolean) {
    await expect(this.header).toHaveAttribute('data-nav-hidden', String(hidden));
  }

  goto() {
    return super.goto('/');
  }

  trigger(name: string): Locator {
    return this.desktopNav.getByRole('button', { name });
  }

  /** Hydration comes after the server render, so a click before it is lost; retry until the menu opens. */
  async openMobileMenu() {
    await expect(async () => {
      await this.menuButton.click();
      await expect(this.menuDialog).toBeVisible({ timeout: 1000 });
    }).toPass();
  }

  async closeMobileMenu() {
    await this.page.keyboard.press('Escape');
    await expect(this.menuDialog).toBeHidden();
  }

  panelLink(name: string): Locator {
    return this.desktopNav.getByRole('link', { name });
  }

  get preview(): Locator {
    return this.desktopNav.getByTestId('nav-preview');
  }

  async expectPreview(text: string) {
    await expect(this.preview).toContainText(text);
  }

  async expectNoPanelLink(name: string) {
    await expect(this.panelLink(name)).toHaveCount(0);
  }

  async focusTriggerAndPressArrowDown(name: string) {
    await expect(async () => {
      await this.trigger(name).focus();
      await this.pressKey('ArrowDown');
      await this.expectOpen(name, true);
    }).toPass();
  }

  mobileGroup(name: string): Locator {
    return this.menuDialog.getByRole('button', { name });
  }

  mobileLink(name: string): Locator {
    return this.menuDialog.getByRole('link', { name });
  }

  async hoverTrigger(name: string) {
    await expect(async () => {
      // Leave first: a pointer that is already over the trigger raises no new enter event.
      await this.page.mouse.move(700, 600);
      await this.trigger(name).hover();
      await expect(this.trigger(name)).toHaveAttribute('aria-expanded', 'true', { timeout: 1000 });
    }).toPass();
  }

  footerTrigger(name: string): Locator {
    return this.footerNav.getByRole('button', { name });
  }

  /** The submenu popover is portaled out of the footer, so it is found on the page. */
  async openFooterGroup(name: string) {
    await this.footerNav.scrollIntoViewIfNeeded();
    await expect(async () => {
      await this.footerTrigger(name).click();
      await expect(this.menuDialog).toBeVisible({ timeout: 1000 });
    }).toPass();
  }

  async expectFooterPopoverLinks(links: Record<string, string>) {
    for (const [name, href] of Object.entries(links)) {
      await expect(this.menuDialog.getByRole('link', { name })).toHaveAttribute('href', href);
    }
  }

  clickFooterPopoverLink(name: string) {
    return this.menuDialog.getByRole('link', { name }).click();
  }

  async expectFooterPopoverClosed() {
    await expect(this.menuDialog).toBeHidden();
  }

  pressKey(key: string) {
    return this.page.keyboard.press(key);
  }

  async clickOutside() {
    await this.page.mouse.click(700, 600);
  }

  async expectOpen(name: string, open: boolean) {
    await expect(this.trigger(name)).toHaveAttribute('aria-expanded', String(open));
  }

  async expectPanelLinks(links: Record<string, string>) {
    for (const [name, href] of Object.entries(links)) {
      await expect(this.panelLink(name)).toHaveAttribute('href', href);
    }
  }

  async expectMobileLinks(links: Record<string, string>) {
    for (const [name, href] of Object.entries(links)) {
      await expect(this.mobileLink(name)).toHaveAttribute('href', href);
    }
  }

  async expectTheme(theme: 'dark' | 'light') {
    await expect(this.page.locator('html')).toHaveAttribute('data-theme', theme);
  }

  /** Hydration comes after the server render, so a click before it is lost; retry until the theme flips. */
  async toggleTheme(to: 'dark' | 'light') {
    await expect(async () => {
      await this.themeToggle.click();
      await this.expectTheme(to);
    }).toPass();
  }

  /** Scrolls so the fixed bar sits over the first section that marks its own surface for the navbar. */
  async scrollUnderMarkedSection() {
    await this.page
      .locator('[data-nav-tone="on-light"]')
      .first()
      .evaluate((section) => {
        window.scrollTo(0, section.getBoundingClientRect().top + window.scrollY + 200);
      });
  }

  /** The light glass bar carries dark text; the dark glass bar does not. */
  async expectTone(tone: 'on-dark' | 'on-light') {
    if (tone === 'on-light') {
      await expect(this.bar).toHaveClass(/text-neutral-2200/);
    } else {
      await expect(this.bar).not.toHaveClass(/text-neutral-2200/);
    }
  }
}
