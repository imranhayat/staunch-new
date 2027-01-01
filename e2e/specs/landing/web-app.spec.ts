import { test } from '../../fixtures';

const WIDTHS = [320, 390, 768, 1024, 1440];

test.describe('Web app development page', () => {
  test('renders without a session', async ({ webAppPage }) => {
    await webAppPage.goto();
    await webAppPage.expectLoaded();
    await webAppPage.expectTitle('Web App Development Services | Staunch');
  });

  test('lists every section', async ({ webAppPage }) => {
    await webAppPage.goto();
    await webAppPage.expectSectionHeadings([
      'Got a Web App Idea Ready to Build?',
      'Our Approach',
      'Web Apps We Have Built',
    ]);
  });

  test('the hero holds the four product screens', async ({ webAppPage }) => {
    await webAppPage.goto();
    await webAppPage.expectHeroScreens([
      'Bliv product screen',
      'BackOps product screen',
      'Instashowing product screen',
      'Wizard Bins & Auctions product screen',
    ]);
  });

  test('Our Approach lists six stages with their text open', async ({ webAppPage }) => {
    await webAppPage.goto();
    await webAppPage.expectStageTitles(['Plan', 'Design', 'Build', 'Test', 'Deploy', 'Maintain']);
    await webAppPage.expectStageTextVisible(
      'We monitor the live web app, diagnose issues, and feed each fix back into the next round of planning.',
    );
  });

  test('the case cards come in the designed order', async ({ webAppPage }) => {
    await webAppPage.goto();
    await webAppPage.expectCaseOrder([
      'Bliv',
      'Wizard Bins & Auctions',
      'BackOps',
      'Instashowing',
      'StellarGRE',
    ]);
  });

  test('the keycap links to the book-a-call target', async ({ webAppPage }) => {
    await webAppPage.goto();
    await webAppPage.expectKeycapLinksToBookCall();
  });

  for (const width of WIDTHS) {
    test(`has no horizontal overflow at ${width}px`, async ({ webAppPage, page }) => {
      await page.setViewportSize({ width, height: 900 });
      await webAppPage.goto();
      await webAppPage.expectLoaded();
      await webAppPage.expectNoHorizontalOverflow();
    });
  }
});
