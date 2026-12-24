import { expect, type Page } from '@playwright/test';

import { BasePage } from './BasePage';

export class CompanyPage extends BasePage {
  readonly heading = this.page.getByRole('heading', { level: 1 });
  readonly outcomes = this.page.locator('#company-outcomes');
  readonly values = this.page.locator('#values');
  readonly story = this.page.locator('#story');
  readonly engagement = this.page.locator('#engagement');
  readonly team = this.page.locator('#team');

  constructor(page: Page) {
    super(page);
  }

  goto() {
    return super.goto('/company');
  }

  async expectLoaded() {
    await expect(this.heading).toHaveText('About Us');
  }

  /** Every section is on the page, in the order the design lists them. */
  async expectSectionsInOrder() {
    const ids = await this.page
      .locator('main section[id]')
      .evaluateAll((nodes) => nodes.map((node) => node.id));
    const wanted = [
      'company-hero',
      'company-outcomes',
      'values',
      'story',
      'engagement',
      'team',
      'cta',
    ];

    expect(ids.filter((id) => wanted.includes(id))).toEqual(wanted);
  }

  async expectOutcome(figure: string) {
    await expect(this.outcomes.locator('.sr-only').getByText(figure, { exact: true })).toHaveCount(
      1,
    );
  }

  async expectIntroCtas() {
    await expect(this.page.getByRole('link', { name: 'Book a discovery call' })).toHaveAttribute(
      'href',
      /#cta$/,
    );
    await expect(this.page.getByRole('link', { name: 'Our story' })).toHaveAttribute(
      'href',
      /#story$/,
    );
  }

  async expectValueCards(titles: string[]) {
    for (const title of titles) {
      await expect(this.values.getByRole('heading', { level: 3, name: title })).toHaveCount(1);
    }
  }

  async expectModels(titles: string[]) {
    for (const title of titles) {
      await expect(this.engagement.getByRole('heading', { level: 3, name: title })).toBeVisible();
    }
  }

  async openStoryChapters() {
    await this.story.scrollIntoViewIfNeeded();
    await this.story.getByRole('button', { name: 'Open the chapters' }).click();
  }

  /** A settled chapter book answers to hover: its text opens next to it. */
  async expectChapterOpensOnHover(label: string, text: string) {
    const book = this.story.getByRole('button', { name: label });
    await expect(book).toHaveAttribute('aria-expanded', 'false', { timeout: 10_000 });
    await book.hover();
    await expect(book).toHaveAttribute('aria-expanded', 'true');
    await expect(book.getByText(text)).toBeVisible();
  }

  /** Keyboard focus opens a settled book the same way hover does, and Escape closes it. */
  async expectChapterOpensOnFocus(label: string) {
    const book = this.story.getByRole('button', { name: label });

    await expect(book).toHaveAttribute('aria-expanded', 'false', { timeout: 10_000 });
    await book.focus();
    await expect(book).toHaveAttribute('aria-expanded', 'true');
    await this.page.keyboard.press('Escape');
    await expect(book).toHaveAttribute('aria-expanded', 'false');
  }

  /** The deal is scroll driven: cards sit stacked until the section scrolls up, then fan out into the row. */
  async expectValueCardsDealWithScroll(title: string) {
    const card = this.values.getByRole('heading', { level: 3, name: title });
    const top = async () => (await card.boundingBox())?.y ?? 0;

    await this.page.evaluate(() => window.scrollTo(0, 0));
    await this.values.scrollIntoViewIfNeeded();
    const stacked = await top();

    await this.values.evaluate((node) => {
      window.scrollTo(0, node.getBoundingClientRect().top + window.scrollY);
    });
    await expect.poll(top).toBeGreaterThan(stacked);
  }

  async expectChapterList(years: string[]) {
    for (const year of years) {
      await expect(this.story.getByRole('heading', { level: 3, name: /./ }).first()).toBeAttached();
      await expect(this.story.getByText(year, { exact: true }).first()).toBeAttached();
    }
  }

  /** The home page's "Real team, real offices, real deal." reel closes the page before the banner. */
  async expectTeamReel() {
    await this.team.scrollIntoViewIfNeeded();
    await expect(this.team.getByRole('heading', { level: 2 })).toContainText('Real team');
    await expect(this.team.getByRole('region', { name: 'Team photos' })).toBeVisible();
  }

  /** Under reduced motion the ring is already settled, so its button offers the way back. */
  async expectRingSettled() {
    await expect(this.story.getByRole('button', { name: 'Back to the ring' })).toBeVisible();
  }
}
