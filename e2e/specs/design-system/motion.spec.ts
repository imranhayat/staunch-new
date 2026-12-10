import { expect, test } from '../../fixtures';

test.describe('design system motion', () => {
  test('slide, rise and scale match the prototype distances and timing', async ({ page }) => {
    await page.goto('/design-system');

    const slide = page.locator('#motion .enter-slide');
    await slide.scrollIntoViewIfNeeded();
    const slideStyle = await slide.evaluate((element) => {
      const style = getComputedStyle(element);
      return {
        duration: style.animationDuration,
        name: style.animationName,
        timing: style.animationTimingFunction,
      };
    });
    expect(slideStyle.name).toContain('mo-slide-x');
    expect(slideStyle.duration).toBe('0.55s');
    expect(slideStyle.timing).toBe('cubic-bezier(0.2, 0.8, 0.2, 1)');

    const rise = page.locator('#motion .enter-rise');
    await expect(rise).toHaveCSS('animation-duration', '0.5s');
    await expect(rise).toHaveCSS('animation-timing-function', 'cubic-bezier(0.2, 0.8, 0.2, 1)');

    const scale = page.locator('#motion .enter-scale');
    await expect(scale).toHaveCSS('animation-duration', '0.7s');
  });
});
