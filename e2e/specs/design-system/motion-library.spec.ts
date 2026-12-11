import { test } from '../../fixtures';

test.describe('design system motion library', () => {
  test('every motion section renders without page errors', async ({ designSystemPage }) => {
    await designSystemPage.goto();
    await designSystemPage.expectMotionSectionsRender();
  });

  test('roll-button rolls on hover', async ({ designSystemPage }) => {
    await designSystemPage.goto();
    await designSystemPage.expectRollButtonRolls();
  });

  test('the marquee moves with motion allowed', async ({ designSystemPage }) => {
    await designSystemPage.goto();
    await designSystemPage.expectMarqueeMoving();
  });

  test.describe('reduced motion', () => {
    test.use({ contextOptions: { reducedMotion: 'reduce' } });

    test('the marquee stays still', async ({ designSystemPage }) => {
      await designSystemPage.goto();
      await designSystemPage.expectMarqueeStill();
    });
  });
});
