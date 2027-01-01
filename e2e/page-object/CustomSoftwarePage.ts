import { expect, type Page } from '@playwright/test';

import { BasePage } from './BasePage';

export class CustomSoftwarePage extends BasePage {
  readonly heading = this.page.getByRole('heading', { level: 1 });
  readonly keycap = this.page.getByRole('link', { name: 'Book a Call', exact: true }).last();
  readonly stages = this.page.locator('#custom-software-process li');
  readonly functions = this.page.getByRole('list', {
    name: 'Business functions we build software for',
  });

  constructor(page: Page) {
    super(page);
  }

  goto() {
    return super.goto('/services/custom-software-development');
  }

  async expectLoaded() {
    await expect(this.heading).toHaveText(
      'Software built around your business. Not the other way around.',
    );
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

  async expectBusinessFunctions(names: string[]) {
    await expect(this.functions.getByRole('listitem')).toHaveCount(names.length);
    for (const name of names) {
      await expect(this.functions.getByText(name, { exact: true })).toBeAttached();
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
    await expect(this.page.locator('#custom-software-cases article h3')).toHaveText(titles);
  }

  async expectKeycapLinksToBookCall() {
    await expect(this.keycap).toHaveAttribute('href', /#contact$/);
  }

  async expectFaqQuestions(count: number) {
    await expect(this.page.locator('#custom-software-faq button[aria-expanded]')).toHaveCount(
      count,
    );
    await expect(
      this.page.locator('#custom-software-faq button[aria-expanded="true"]'),
    ).toHaveCount(0);
  }

  async expectFooterHeading(text: string) {
    await expect(this.page.locator('#contact-title')).toHaveText(text);
  }
}
