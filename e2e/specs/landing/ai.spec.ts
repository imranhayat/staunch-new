import { test } from '../../fixtures';

const WIDTHS = [390, 768, 1024, 1440];

test.describe('AI services page', () => {
  test('renders without a session', async ({ aiPage }) => {
    await aiPage.goto();
    await aiPage.expectLoaded();
    await aiPage.expectTitle('Artificial Intelligence & Machine Learning Services | Staunch');
  });

  test('lists every section', async ({ aiPage }) => {
    await aiPage.goto();
    await aiPage.expectSectionHeadings([
      'Engineered AI Measurable Outcomes',
      'AI Opportunities in Your Business',
      'Engineering AI for Real-World Impact',
      'Our AI Capabilities',
      'AI in Your Industry',
      'What our partners say about us',
      'Everything You’re Wondering',
    ]);
  });

  test('the opportunities bento shows six cards and reveals a description on hover', async ({
    aiPage,
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await aiPage.goto();
    await aiPage.expectOpportunityCards([
      'Autonomous SOAP Notes Generation',
      'Intelligent Provider Matching',
      'Smart Medication Reorder',
      'Predictive Repair Cost Estimation',
      'AI-Powered Buy-Box Analysis',
      'Supply Chain Operations',
    ]);
    const supply =
      'Help manufacturers, distributors, and 3PL providers manage bulk orders and claims';
    await aiPage.hoverOpportunity('Supply Chain Operations', supply);
    await aiPage.expectOpportunityClosedAfterLeaving('Supply Chain Operations', supply);
  });

  test('the hero robot is drawn and stays still under reduced motion', async ({ aiPage, page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await aiPage.goto();
    await aiPage.expectRobotDrawn();
    const still = await aiPage.robotPixels();
    await aiPage.expectRobotStill(still);
  });

  test('the hero robot animates when motion is allowed', async ({ aiPage, page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await aiPage.allowMotion();
    await aiPage.goto();
    await aiPage.expectRobotDrawn();
    const before = await aiPage.robotPixels();
    await aiPage.movePointer(120, 200);
    await aiPage.expectRobotAnimating(before);
  });

  for (const width of WIDTHS) {
    test(`has no horizontal overflow at ${width}px`, async ({ aiPage, page }) => {
      await page.setViewportSize({ width, height: 900 });
      await aiPage.goto();
      await aiPage.expectLoaded();
      await aiPage.expectNoHorizontalOverflow();
    });
  }

  test('the first FAQ question is open on load and another opens on click', async ({ aiPage }) => {
    await aiPage.goto();
    await aiPage.expectFaqOpenOnLoad(
      'How do you identify the right AI opportunities for our business?',
    );
    await aiPage.expectFaqAnswerOpens(
      'How quickly can you validate an AI use case before full-scale development?',
    );
  });

  test('the navbar links go to their pages', async ({ aiPage, page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await aiPage.goto();
    await aiPage.expectNavLink('Company', '/company');
  });

  test('Repair Pricer and Fiverr link to Behance, the rest to the contact form', async ({
    aiPage,
  }) => {
    await aiPage.goto();
    const behance = /^https:\/\/www\.behance\.net\/gallery\/\d+\//;
    await aiPage.expectCaseStudyLink('Resolve by Repair Pricer', behance, true);
    await aiPage.expectCaseStudyLink('Fiverr AI Tool', behance, true);
    await aiPage.expectCaseStudyLink('BackOps', '#contact', false);
    await aiPage.expectCaseStudyLink('Write Now AI', '#contact', false);
  });

  test('the industry strip shows every industry and opens one at a time', async ({
    aiPage,
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await aiPage.goto();
    await aiPage.expectIndustriesAllVisible([
      'Healthcare',
      'Education',
      'Real Estate',
      'Supply Chain',
      'Insurance',
      'Logistics & Transportation',
      'E-commerce',
    ]);
    await aiPage.expectIndustryOpen('Healthcare');
    await aiPage.openIndustry('Real Estate');
    await aiPage.expectIndustryOpen('Real Estate');
  });
});
