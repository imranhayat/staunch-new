import { expect, type Page } from '@playwright/test';

import { BasePage } from './BasePage';

export class MobileAppPage extends BasePage {
  readonly heading = this.page.getByRole('heading', { level: 1 });
  readonly tabs = this.page.getByRole('tab');
  readonly screen = this.page.locator('#mobile-screen img');
  readonly stages = this.page.locator('#mobile-process li');

  constructor(page: Page) {
    super(page);
  }

  goto() {
    return super.goto('/services/mobile-app-development');
  }

  async expectLoaded() {
    await expect(this.heading).toHaveText('Mobile Apps Built for Speed, Stability, and Scale');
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

  async expectTabTitles(titles: string[]) {
    await expect(this.tabs).toHaveText(titles.map((title) => new RegExp(`^${title}`)));
  }

  async chooseTab(name: string) {
    await this.page.getByRole('tab', { name: new RegExp(`^${name}`) }).click();
  }

  async pressArrowDown() {
    await this.page.getByRole('tab', { selected: true }).press('ArrowDown');
  }

  async expectScreen(alt: string, srcPart: string) {
    await expect(this.screen).toHaveAttribute('alt', alt);
    await expect(this.screen).toHaveAttribute('src', new RegExp(srcPart));
  }

  async choosePlatform(name: 'Android' | 'iOS') {
    await this.page
      .getByRole('radiogroup', { name: 'Platform' })
      .getByRole('radio', { name })
      .click();
  }

  async chooseAccent(name: 'Blue' | 'Green' | 'Violet') {
    await this.page.getByRole('radio', { name, exact: true }).click();
  }

  async turnOnDarkMode() {
    await this.page.locator('#mobile-hero').getByRole('switch', { name: 'Dark mode' }).check();
  }

  async expectStageTitles(titles: string[]) {
    await expect(this.stages.getByRole('heading', { level: 3 })).toHaveText(titles);
  }

  /** Under reduced motion (the suite default) the section is a plain list with every stage open. */
  async expectStageTextVisible(text: string) {
    await expect(this.stages.getByText(text)).toBeVisible();
  }

  async expectCaseOrder(titles: string[]) {
    await expect(this.page.locator('#work article h3')).toHaveText(titles);
  }

  async expectStoreLinks(hrefs: Record<string, string>) {
    for (const [name, href] of Object.entries(hrefs)) {
      await expect(this.page.getByRole('link', { name })).toHaveAttribute('href', href);
    }
  }

  async expectFaqQuestions(count: number) {
    await expect(this.page.locator('#mobile-app-faq button[aria-expanded]')).toHaveCount(count);
    await expect(this.page.locator('#mobile-app-faq button[aria-expanded="true"]')).toHaveCount(0);
  }
}
