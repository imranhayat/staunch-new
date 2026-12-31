import { expect, type Locator, type Page } from '@playwright/test';

import { BasePage } from './BasePage';

export class ProptechPage extends BasePage {
  readonly heading = this.page.getByRole('heading', { level: 1 });
  readonly serve = this.page.locator('#proptech-serve');
  readonly faq = this.page.locator('#proptech-faq');

  constructor(page: Page) {
    super(page);
  }

  goto() {
    return super.goto('/industries/proptech');
  }

  async expectLoaded() {
    await expect(this.heading).toHaveText('We build the software behind modern real estate');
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

  servePanel(name: string) {
    return this.serve.getByRole('button', { name: `Show ${name}`, exact: true });
  }

  async expectCaseStudyLink(title: string, href: string) {
    await expect(
      this.page.getByRole('link', { name: `View case study: ${title}` }),
    ).toHaveAttribute('href', href);
  }

  async expectFaqClosedOnLoad(question: string) {
    await expect(this.faq.getByRole('button', { name: question })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
  }

  solutionTile(title: string) {
    return this.page.locator('#proptech-solutions li').filter({ hasText: title });
  }

  async expectSolutionRevealedOnHover(title: string) {
    const tile = this.solutionTile(title);
    await tile.scrollIntoViewIfNeeded();
    await tile.hover();
    await expect(tile.locator('p')).toBeVisible();
    await expect(tile.locator('p')).toHaveCSS('opacity', '1');
    await this.expectCopyInsideTile(tile);
  }

  /** The tile grows with its copy, so the paragraph never ends below the tile edge. */
  async expectCopyInsideTile(tile: Locator) {
    const copy = await tile.locator('p').boundingBox();
    const frame = await tile.boundingBox();
    expect(copy && frame && copy.y + copy.height <= frame.y + frame.height).toBe(true);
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
}
