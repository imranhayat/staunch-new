import { expect, test } from '../../fixtures';

const WIDTHS = [320, 390, 768, 1024, 1440];

test.describe('home page', () => {
  test('renders without a session', async ({ landingPage }) => {
    await landingPage.goto();
    await landingPage.expectLoaded();
    await landingPage.expectTitle('Custom Software Development Company - Staunch');
  });

  for (const width of WIDTHS) {
    test(`has no horizontal overflow at ${width}px`, async ({ landingPage, page }) => {
      await page.setViewportSize({ width, height: 900 });
      await landingPage.goto();
      await landingPage.expectLoaded();
      await landingPage.expectNoHorizontalOverflow();
    });
  }

  test('the mobile menu opens and closes', async ({ landingPage, page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await landingPage.goto();
    await landingPage.openMenu();
    await landingPage.expectMenuLinks(['Our work', 'Company']);
    await landingPage.closeMenu();
  });

  test('the desktop navigation shows the links', async ({ landingPage, page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await landingPage.goto();
    await expect(landingPage.desktopNav).toBeVisible();
    await expect(landingPage.menuButton).toBeHidden();
  });

  test('the testimonial arrows move the row', async ({ landingPage }) => {
    await landingPage.goto();
    await landingPage.expectNextTestimonialMovesRow();
  });

  test('a video testimonial opens in a lightbox and closes with Escape', async ({
    landingPage,
  }) => {
    await landingPage.goto();
    await landingPage.openVideoTestimonial();
    await landingPage.closeVideoTestimonial();
  });

  test('the Why Staunch section lists the four figures', async ({ landingPage }) => {
    await landingPage.goto();
    await landingPage.expectWhyStaunchFigures(['15+', '5+', '100K+', '$50M+']);
  });

  test('case studies link to Behance in a new tab, and the rest to the contact form', async ({
    landingPage,
  }) => {
    await landingPage.goto();
    const behance = /^https:\/\/www\.behance\.net\/gallery\/\d+\//;
    for (const title of ['Bliv', 'Instashowing', 'Homebldr', 'Resolve by Repair Pricer']) {
      await landingPage.expectCaseStudyLink(title, behance, true);
    }
    await landingPage.expectCaseStudyLink('StellarGRE', behance, true);
    await landingPage.expectCaseStudyLink('ScholarDen', behance, true);
    await landingPage.expectCaseStudyLink('Karpa Health', '#contact', false);
    await landingPage.expectCaseStudyLink('Safer Health', '#contact', false);
  });

  test('the safeguards card spells HIPAA correctly', async ({ landingPage }) => {
    await landingPage.goto();
    await landingPage.expectSafeguardPill('HIPAA Compliance');
  });

  test('the team carousel shows the nine photos', async ({ landingPage }) => {
    await landingPage.goto();
    await landingPage.expectTeamPhotos(9);
  });
});
