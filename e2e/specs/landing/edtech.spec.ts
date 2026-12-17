import { test } from '../../fixtures';

const WIDTHS = [320, 390, 768, 1024, 1440];

test.describe('Edtech page', () => {
  test('renders without a session', async ({ edtechPage }) => {
    await edtechPage.goto();
    await edtechPage.expectLoaded();
    await edtechPage.expectTitle('Education Software Development Services | Staunch');
  });

  test('lists every section', async ({ edtechPage }) => {
    await edtechPage.goto();
    await edtechPage.expectSectionHeadings([
      'EdTech Solutions We Build',
      'Our Work',
      'Who We Serve',
      'What our partners say about us',
      'Everything You’re Wondering',
    ]);
  });

  test('shows the six solution cards', async ({ edtechPage }) => {
    await edtechPage.goto();
    await edtechPage.expectSolutionCards([
      'Mentorship & Academic Guidance Platforms',
      'Personalized & AI-Powered Learning',
      'Test Preparation & Assessment Platforms',
      'Education CRM & Engagement Platforms',
      'Educational Mobile Apps',
      'Learning Management Platforms',
    ]);
  });

  test('a solution card highlights on hover', async ({ edtechPage, page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await edtechPage.goto();
    await edtechPage.expectSolutionHighlightsOnHover('Educational Mobile Apps');
  });

  test('the two case study cards link to their pages', async ({ edtechPage }) => {
    await edtechPage.goto();
    await edtechPage.expectCaseStudyLink('StellarGRE', '/case-studies/stellargre');
    await edtechPage.expectCaseStudyLink('ScholarDen', '/case-studies/scholarden');
  });

  test('Who We Serve opens the clicked panel', async ({ edtechPage, page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await edtechPage.goto();
    await edtechPage.openServePanel('Test prep and tutoring institutes');
  });

  test('the first question is open on load', async ({ edtechPage }) => {
    await edtechPage.goto();
    await edtechPage.expectFaqOpenOnLoad('What does a project cost?');
  });

  for (const width of WIDTHS) {
    test(`has no horizontal overflow at ${width}px`, async ({ edtechPage, page }) => {
      await page.setViewportSize({ width, height: 900 });
      await edtechPage.goto();
      await edtechPage.expectLoaded();
      await edtechPage.expectNoHorizontalOverflow();
    });
  }
});
