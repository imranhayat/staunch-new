import { test } from '../../fixtures';

const WIDTHS = [320, 390, 768, 1024, 1440];

test.describe('Custom software development page', () => {
  test('renders without a session', async ({ customSoftwarePage }) => {
    await customSoftwarePage.goto();
    await customSoftwarePage.expectLoaded();
    await customSoftwarePage.expectTitle('Custom Software Development Services - Staunch');
  });

  test('lists every section', async ({ customSoftwarePage }) => {
    await customSoftwarePage.goto();
    await customSoftwarePage.expectSectionHeadings([
      'Outgrown your existing software? Let’s build what comes next.',
      'Our Approach',
      'Products We Have Delivered',
      'Everything You’re Wondering',
    ]);
  });

  test('the hero turns ten business functions around the mark', async ({ customSoftwarePage }) => {
    await customSoftwarePage.goto();
    await customSoftwarePage.expectBusinessFunctions([
      'Billing',
      'Scheduling',
      'CRM',
      'Reporting',
      'Inventory',
      'Documents',
      'Messaging',
      'Integrations',
      'Payments',
      'Approvals',
    ]);
  });

  test('Our Approach names the live software in its last stage', async ({ customSoftwarePage }) => {
    await customSoftwarePage.goto();
    await customSoftwarePage.expectStageTitles([
      'Plan',
      'Design',
      'Build',
      'Test',
      'Deploy',
      'Maintain',
    ]);
    await customSoftwarePage.expectStageTextVisible(
      'We monitor the live software, diagnose issues, and feed each fix back into the next round of planning.',
    );
  });

  test('the four case cards come in the designed order', async ({ customSoftwarePage }) => {
    await customSoftwarePage.goto();
    await customSoftwarePage.expectCaseOrder([
      'Bliv',
      'Wizard Bins & Auctions',
      'BackOps',
      'Instashowing',
    ]);
  });

  test('the FAQ has seven questions, all closed', async ({ customSoftwarePage }) => {
    await customSoftwarePage.goto();
    await customSoftwarePage.expectFaqQuestions(7);
  });

  test('the keycap and the footer follow the book a call link', async ({ customSoftwarePage }) => {
    await customSoftwarePage.goto();
    await customSoftwarePage.expectKeycapLinksToBookCall();
    await customSoftwarePage.expectFooterHeading('Building the Next Software Product?');
  });

  for (const width of WIDTHS) {
    test(`has no horizontal overflow at ${width}px`, async ({ customSoftwarePage, page }) => {
      await page.setViewportSize({ width, height: 900 });
      await customSoftwarePage.goto();
      await customSoftwarePage.expectNoHorizontalOverflow();
    });
  }
});
