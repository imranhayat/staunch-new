import { expect, type Page } from '@playwright/test';

import { BasePage } from './BasePage';

export class CaseStudyPage extends BasePage {
  readonly heading = this.page.getByRole('heading', { level: 1 });
  readonly challengePanels = this.page.getByRole('button', { name: /^Show challenge:/ });

  constructor(page: Page) {
    super(page);
  }

  goto(slug: string) {
    return super.goto(`/case-studies/${slug}`);
  }

  async expectLoaded(name: string) {
    await expect(this.heading).toHaveText(name);
  }

  async expectSectionHeadings(names: string[]) {
    for (const name of names) {
      await expect(this.page.getByRole('heading', { level: 2, name })).toBeAttached();
    }
  }

  /** The home link in the header shows the dark logo on light bars and the white one on dark bars. */
  async expectNavbarTone(tone: 'on-dark' | 'on-light') {
    const logo = this.page.getByRole('banner').getByRole('link', { name: /home$/ }).locator('img');
    await expect(logo).toHaveAttribute(
      'src',
      tone === 'on-light' ? '/logos/brand/staunch.svg' : '/logos/brand/staunch-white.svg',
    );
  }

  async scrollToBottom() {
    await this.page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  }

  async scrollToTop() {
    await this.page.evaluate(() => window.scrollTo(0, 0));
  }

  allowMotion() {
    return this.page.emulateMedia({ reducedMotion: 'no-preference' });
  }

  /** Scrolls so the pinned Solution story sits at its first step. */
  async scrollToSolution() {
    const heading = this.page.getByRole('heading', { level: 2, name: 'The Solution' });
    await heading.scrollIntoViewIfNeeded();
    await this.page.evaluate(() => window.scrollBy(0, 200));
  }

  /** A story step whose picture has not been reached yet is clipped away; a missing or invalid clip-path leaves it on top. */
  async expectStoryStepClipped(id: string) {
    const media = this.page.locator(`[data-step-id="${id}"]`);
    await expect(media).toHaveCSS('clip-path', /^inset\(100%/);
  }

  async expectSummary(text: string) {
    await expect(this.page.getByText(text)).toBeVisible();
  }

  /** The Challenge list on wide screens: one numbered row per problem. */
  async expectChallengeRows(count: number) {
    await expect(this.page.locator('section.bg-black ol > li')).toHaveCount(count);
  }

  async expectNoHorizontalOverflow() {
    const overflow = await this.page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  }

  async expectComingSoon(name: string) {
    await expect(this.heading).toContainText(name);
    await expect(
      this.page.getByRole('heading', { level: 2, name: 'This page is coming soon' }),
    ).toBeVisible();
  }

  async openChallengePanel(label: string) {
    const trigger = this.page.getByRole('button', { name: `Show challenge: ${label}` });
    await trigger.scrollIntoViewIfNeeded();
    // The page is server-rendered, so a click before hydration is replayed later; only click while it is closed.
    await expect(async () => {
      if ((await trigger.getAttribute('aria-expanded')) !== 'true') await trigger.click();
      await expect(trigger).toHaveAttribute('aria-expanded', 'true', { timeout: 1000 });
    }).toPass();
  }

  async expectRelatedLink(name: string, href: string) {
    await expect(this.page.getByRole('link', { name: new RegExp(name) }).first()).toHaveAttribute(
      'href',
      href,
    );
  }
}
