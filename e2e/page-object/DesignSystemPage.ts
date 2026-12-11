import { expect, type Locator, type Page } from '@playwright/test';

import { BasePage } from './BasePage';

const MOTION_SECTIONS = [
  'motion-button-text',
  'motion-reveal',
  'motion-loop',
  'motion-media',
  'motion-scroll',
  'motion-pointer',
  'motion-gl',
] as const;

export class DesignSystemPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  goto() {
    return super.goto('/design-system');
  }

  section(id: string) {
    return this.page.locator(`#${id}`);
  }

  /** The site scrolls smoothly, so wait for the page to stop moving before pointer actions. */
  private async scrollTo(target: string | Locator) {
    const locator = typeof target === 'string' ? this.section(target) : target;
    await locator.scrollIntoViewIfNeeded();
    let last = -1;
    await expect
      .poll(async () => {
        const y = await this.page.evaluate(() => window.scrollY);
        const settled = y === last;
        last = y;
        return settled;
      })
      .toBe(true);
  }

  async expectMotionSectionsRender() {
    for (const id of MOTION_SECTIONS) {
      await this.scrollTo(id);
      await expect(this.section(id)).toBeVisible();
    }
  }

  async expectRollButtonRolls() {
    await this.scrollTo('motion-button-text');
    const section = this.section('motion-button-text');
    const button = section.getByRole('button', { name: /start project/i }).first();
    const transforms = () =>
      button.evaluate((el) =>
        [...el.querySelectorAll('*')].map((node) => getComputedStyle(node).transform).join('|'),
      );
    await this.scrollTo(button);
    const rest = await transforms();
    // The page is server-rendered, so a hover before hydration is lost; retry until it rolls.
    await expect(async () => {
      await this.page.mouse.move(0, 0);
      await button.hover();
      await expect.poll(transforms, { timeout: 1500 }).not.toBe(rest);
    }).toPass();
  }

  async expectMarqueeStill() {
    await this.scrollTo('motion-loop');
    const section = this.section('motion-loop');
    const transforms = () =>
      section.evaluate((el) =>
        [...el.querySelectorAll('*')].map((node) => getComputedStyle(node).transform).join('|'),
      );
    const first = await transforms();
    await expect.poll(transforms, { intervals: [200, 400], timeout: 1500 }).toBe(first);
  }

  async expectMarqueeMoving() {
    await this.scrollTo('motion-loop');
    const section = this.section('motion-loop');
    const transforms = () =>
      section.evaluate((el) =>
        [...el.querySelectorAll('*')].map((node) => getComputedStyle(node).transform).join('|'),
      );
    const first = await transforms();
    await expect.poll(transforms).not.toBe(first);
  }
}
