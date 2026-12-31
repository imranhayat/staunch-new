import { test } from '../../fixtures';

const WIDTHS = [320, 390, 768, 1024, 1440];

test.describe('Mobile app development page', () => {
  test('renders without a session', async ({ mobileAppPage }) => {
    await mobileAppPage.goto();
    await mobileAppPage.expectLoaded();
    await mobileAppPage.expectTitle('Mobile App Development Services | Staunch');
  });

  test('lists every section', async ({ mobileAppPage }) => {
    await mobileAppPage.goto();
    await mobileAppPage.expectSectionHeadings([
      'Got a Mobile App Idea Ready to Build?',
      'Our Approach',
      'Our Mobile Builds',
      'Pick the Model that Fits Your Needs',
    ]);
  });

  test('the five capability tabs change the phone screen', async ({ mobileAppPage }) => {
    await mobileAppPage.goto();
    await mobileAppPage.expectTabTitles([
      'Push notifications',
      'Offline use',
      'Device permissions',
      'Backend integrations',
      'Touch and navigation',
    ]);
    await mobileAppPage.expectScreen('Tour de Lights notification settings', 'push-ios-blue-light');
    await mobileAppPage.pressArrowDown();
    await mobileAppPage.expectScreen(
      'Concept screen: Tour de Lights ready for offline use',
      'offline-ios-blue-light',
    );
  });

  test('platform, accent and dark mode pick the matching screenshot', async ({ mobileAppPage }) => {
    await mobileAppPage.goto();
    await mobileAppPage.chooseTab('Device permissions');
    await mobileAppPage.choosePlatform('Android');
    await mobileAppPage.chooseAccent('Green');
    await mobileAppPage.turnOnDarkMode();
    await mobileAppPage.expectScreen(
      'Tour de Lights location permission request',
      'perm-and-green-dark',
    );
  });

  test('Our Approach lists six stages with their text open', async ({ mobileAppPage }) => {
    await mobileAppPage.goto();
    await mobileAppPage.expectStageTitles([
      'Plan',
      'Design',
      'Build',
      'Test',
      'Deploy',
      'Maintain',
    ]);
    await mobileAppPage.expectStageTextVisible(
      'We monitor the live app, diagnose issues, and feed each fix back into the next round of planning.',
    );
  });

  test('the five app cards come in the designed order', async ({ mobileAppPage }) => {
    await mobileAppPage.goto();
    await mobileAppPage.expectCaseOrder([
      'InstaShowing',
      'StellarGRE',
      'Function RX',
      'Wizard Bins & Auctions',
      'Tour de Lights',
    ]);
  });

  test('every app with store listings links to both stores', async ({ mobileAppPage }) => {
    await mobileAppPage.goto();
    await mobileAppPage.expectStoreLinks({
      'Download Tour de Lights on the App Store':
        'https://apps.apple.com/in/app/tour-de-lights/id6753988914',
      'Get Tour de Lights on Google Play':
        'https://play.google.com/store/apps/details?id=com.tourdelights&hl=en',
    });
  });

  test('the FAQ has seven questions, all closed', async ({ mobileAppPage }) => {
    await mobileAppPage.goto();
    await mobileAppPage.expectFaqQuestions(7);
  });

  for (const width of WIDTHS) {
    test(`has no horizontal overflow at ${width}px`, async ({ mobileAppPage, page }) => {
      await page.setViewportSize({ width, height: 900 });
      await mobileAppPage.goto();
      await mobileAppPage.expectLoaded();
      await mobileAppPage.expectNoHorizontalOverflow();
    });
  }
});
