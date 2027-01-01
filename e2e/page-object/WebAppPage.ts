import { expect, type Page } from '@playwright/test';

import { BasePage } from './BasePage';

export class WebAppPage extends BasePage {
  readonly heading = this.page.getByRole('heading', { level: 1 });
  readonly keycap = this.page.getByRole('link', { name: 'Book a Call', exact: true }).last();
  readonly stages = this.page.locator('#web-app-process li');

  constructor(page: Page) {
    super(page);
  }

  goto() {
    return super.goto('/services/web-app-development');
  }

  async expectLoaded() {
    await expect(this.heading).toHaveText('From idea to web app. Without the long wait.');
  }

  async expectNoHorizontalOverflow() {
    const overflow = await this.page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  }

  async expectSectionHeadings(names: string[]) {
    for (const name of names) {
      await expect(this.page.getByRole('heading', { level: 2, name })).toBeAttached();
    }
  }

  async expectHeroScreens(names: string[]) {
    for (const name of names) {
      await expect(this.page.getByRole('img', { name })).toBeAttached();
    }
  }

  async expectStageTitles(titles: string[]) {
    await expect(this.stages.getByRole('heading', { level: 3 })).toHaveText(titles);
  }

  /** Under reduced motion (the suite default) every stage is open, so its text is readable. */
  async expectStageTextVisible(text: string) {
    await expect(this.stages.getByText(text)).toBeVisible();
  }

  async expectCaseOrder(titles: string[]) {
    await expect(this.page.locator('#web-app-cases article h3')).toHaveText(titles);
  }

  async expectKeycapLinksToBookCall() {
    await expect(this.keycap).toHaveAttribute('href', /#contact$/);
  }
}
