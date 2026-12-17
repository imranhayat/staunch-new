import { expect, type Page } from '@playwright/test';

import { BasePage } from './BasePage';

export class EdtechPage extends BasePage {
  readonly heading = this.page.getByRole('heading', { level: 1 });
  readonly serve = this.page.locator('#edtech-serve');
  readonly faq = this.page.locator('#edtech-faq');
  readonly solutions = this.page.locator('#edtech-solutions');

  constructor(page: Page) {
    super(page);
  }

  goto() {
    return super.goto('/industries/edtech');
  }

  async expectLoaded() {
    await expect(this.heading).toHaveText('Building the next generation of learning platforms');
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

  solutionCard(title: string) {
    return this.solutions.getByRole('heading', { level: 3, name: title });
  }

  async expectSolutionCards(titles: string[]) {
    for (const title of titles) {
      await expect(this.solutionCard(title)).toBeAttached();
    }
  }

  /** The frame behind a card turns violet on hover. */
  async expectSolutionHighlightsOnHover(title: string) {
    const frame = this.solutionCard(title).locator('xpath=ancestor::div[@tabindex="0"][1]');
    await frame.scrollIntoViewIfNeeded();
    await frame.hover();
    await expect(frame).toHaveCSS('background-color', /^rgb\(11\d, 5\d, 25\d\)$/);
  }

  servePanel(name: string) {
    return this.serve.getByRole('button', { name: `Show ${name}`, exact: true });
  }

  async openServePanel(name: string) {
    await this.servePanel(name).scrollIntoViewIfNeeded();
    // The page is server-rendered, so a click before hydration is lost; retry until the panel opens.
    await expect(async () => {
      await this.servePanel(name).click();
      await expect(this.servePanel(name)).toHaveAttribute('aria-expanded', 'true', {
        timeout: 1000,
      });
    }).toPass();
  }

  async expectCaseStudyLink(title: string, href: string) {
    await expect(
      this.page.getByRole('link', { name: `View case study: ${title}` }),
    ).toHaveAttribute('href', href);
  }

  async expectFaqOpenOnLoad(question: string) {
    await expect(this.faq.getByRole('button', { name: question })).toHaveAttribute(
      'aria-expanded',
      'true',
    );
  }
}
