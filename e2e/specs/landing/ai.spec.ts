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
      'Eight capabilities, one engineering team',
      'AI in Your Industry',
      'What our partners say about us',
      'Straight Answers',
    ]);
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

  test('a FAQ question opens its answer', async ({ aiPage }) => {
    await aiPage.goto();
    await aiPage.expectFaqAnswerOpens(
      'How do you identify the right AI opportunities for our business?',
    );
  });

  test('the navbar links go to the home page sections', async ({ aiPage, page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await aiPage.goto();
    await aiPage.expectNavLink('HealthTech', '/#healthtech');
  });
});
