import { expect, type Page } from '@playwright/test';

import { BasePage } from './BasePage';

export class OurWorkPage extends BasePage {
  readonly heading = this.page.getByRole('heading', { level: 1 });
  readonly caseLinks = this.page.getByRole('link', { name: /^View case study:/ });

  constructor(page: Page) {
    super(page);
  }

  goto() {
    return super.goto('/our-work');
  }

  async expectLoaded() {
    await expect(this.heading).toHaveText('Our work');
  }

  async expectCaseCount(count: number) {
    await expect(this.caseLinks).toHaveCount(count);
  }

  async expectCaseLink(title: string, href: string) {
    await expect(
      this.page.getByRole('link', { name: `View case study: ${title}` }),
    ).toHaveAttribute('href', href);
  }

  async openViewAllFromCaseStudy() {
    await this.page.getByRole('link', { name: 'View All' }).click();
  }
}
