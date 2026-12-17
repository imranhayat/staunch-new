import { test } from '../../fixtures';

const WIDTHS = [320, 390, 768, 1024, 1440];

test.describe('Proptech page', () => {
  test('renders without a session', async ({ proptechPage }) => {
    await proptechPage.goto();
    await proptechPage.expectLoaded();
    await proptechPage.expectTitle('PropTech Software Development Services | Staunch');
  });

  test('lists every section', async ({ proptechPage }) => {
    await proptechPage.goto();
    await proptechPage.expectSectionHeadings([
      'Transforming Real Estate Through Smarter Digital Solutions',
      'PropTech Solutions We Build',
      'Who We Serve',
      'What our partners say about us',
      'Everything You’re Wondering',
    ]);
  });

  test('the three case study cards link to their pages', async ({ proptechPage }) => {
    await proptechPage.goto();
    await proptechPage.expectCaseStudyLink('Instashowing', '/case-studies/instashowing');
    await proptechPage.expectCaseStudyLink('Homebldr', '/case-studies/homebldr');
    await proptechPage.expectCaseStudyLink('Repair Pricer', '/case-studies/repairpricer');
  });

  test('a solution tile reveals its description on hover', async ({ proptechPage, page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await proptechPage.goto();
    await proptechPage.expectSolutionRevealedOnHover('Showing & Booking Apps');
    await proptechPage.expectSolutionRevealedOnHover('Real estate analytics & dashboards');
  });

  test('Who We Serve opens the clicked panel', async ({ proptechPage, page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await proptechPage.goto();
    await proptechPage.openServePanel('Developers');
  });

  test('the first question is open on load', async ({ proptechPage }) => {
    await proptechPage.goto();
    await proptechPage.expectFaqOpenOnLoad(
      'How much does custom real estate software development cost?',
    );
  });

  for (const width of WIDTHS) {
    test(`has no horizontal overflow at ${width}px`, async ({ proptechPage, page }) => {
      await page.setViewportSize({ width, height: 900 });
      await proptechPage.goto();
      await proptechPage.expectLoaded();
      await proptechPage.expectNoHorizontalOverflow();
    });
  }
});
