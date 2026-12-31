import { expect, type Page } from '@playwright/test';

import { BasePage } from './BasePage';

export class AiPage extends BasePage {
  readonly heading = this.page.getByRole('heading', { level: 1 });
  readonly desktopNav = this.page.getByRole('navigation', { name: 'Primary' });
  readonly robot = this.page.locator('#ai-hero canvas');
  readonly industries = this.page.locator('#ai-industries');
  readonly opportunities = this.page.locator('#ai-opportunities');
  readonly faq = this.page.getByRole('region', { name: /everything you.re wondering/i });

  constructor(page: Page) {
    super(page);
  }

  goto() {
    return super.goto('/services/ai-development-services');
  }

  async expectLoaded() {
    await expect(this.heading).toContainText('Move beyond AI that answers');
    await expect(this.heading).toContainText('Build AI that works');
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

  async expectFaqClosedOnLoad(question: string) {
    await expect(this.faq.getByRole('button', { name: question })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
  }

  async expectFaqAnswerOpens(question: string) {
    const trigger = this.faq.getByRole('button', { name: question });
    await trigger.scrollIntoViewIfNeeded();
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    // The page is server-rendered, so a click before hydration is queued and replayed later; only click while
    // it is still closed so a replayed click and a retry never cancel each other out.
    await expect(async () => {
      if ((await trigger.getAttribute('aria-expanded')) !== 'true') await trigger.click();
      await expect(trigger).toHaveAttribute('aria-expanded', 'true', { timeout: 1000 });
    }).toPass();
  }

  async expectNavLink(name: string, href: string) {
    await expect(this.desktopNav.getByRole('link', { name })).toHaveAttribute('href', href);
  }

  /** The suite runs with reduced motion on; call this before `goto` to let the robot move. */
  allowMotion() {
    return this.page.emulateMedia({ reducedMotion: 'no-preference' });
  }

  async expectRobotDrawn() {
    await expect(this.robot).toBeVisible();
    await expect(this.robot).toHaveCSS('opacity', '1');
  }

  robotPixels() {
    return this.robot.screenshot();
  }

  async movePointer(x: number, y: number) {
    await this.page.mouse.move(x, y, { steps: 4 });
  }

  /** Breathing and blinking also change the picture, so this only proves the robot is animating. */
  async expectRobotAnimating(before: Buffer) {
    await expect.poll(async () => !(await this.robotPixels()).equals(before)).toBe(true);
  }

  async expectRobotStill(before: Buffer) {
    await this.movePointer(100, 200);
    await this.movePointer(1300, 600);
    expect((await this.robotPixels()).equals(before)).toBe(true);
  }

  async expectCaseStudyLink(title: string, href: string | RegExp, opensInNewTab: boolean) {
    const link = this.page.getByRole('link', { name: `View case study: ${title}` });
    await expect(link).toHaveAttribute('href', href);
    if (opensInNewTab) {
      await expect(link).toHaveAttribute('target', '_blank');
    } else {
      await expect(link).not.toHaveAttribute('target', '_blank');
    }
  }

  industryButton(name: string) {
    return this.industries.getByRole('button', { name, exact: true });
  }

  async expectIndustryOpen(name: string) {
    await expect(this.industryButton(name)).toHaveAttribute('aria-expanded', 'true');
  }

  async expectIndustriesAllVisible(names: string[]) {
    await this.industries.scrollIntoViewIfNeeded();
    for (const name of names) {
      await expect(this.industryButton(name)).toBeVisible();
    }
  }

  async openIndustry(name: string) {
    // The page is server-rendered, so a click before hydration is lost; retry until the tab opens.
    await expect(async () => {
      await this.industryButton(name).click();
      await expect(this.industryButton(name)).toHaveAttribute('aria-expanded', 'true', {
        timeout: 1000,
      });
    }).toPass();
  }

  opportunityCard(title: string) {
    return this.opportunities.getByRole('article', { name: title });
  }

  async expectOpportunityCards(titles: string[]) {
    await this.opportunities.scrollIntoViewIfNeeded();
    for (const title of titles) {
      await expect(this.opportunityCard(title)).toBeAttached();
    }
  }

  async hoverOpportunity(title: string, description: string) {
    const card = this.opportunityCard(title);
    await card.scrollIntoViewIfNeeded();
    await card.hover();
    await expect(card).toHaveAttribute('data-open', 'true');
    await expect(card.getByText(description)).toHaveCSS('opacity', '1');
  }

  async expectOpportunityClosedAfterLeaving(title: string, description: string) {
    await this.page.mouse.move(0, 0);
    await expect(this.opportunityCard(title)).toHaveAttribute('data-open', 'false');
    await expect(this.opportunityCard(title).getByText(description)).toHaveCSS('opacity', '0');
  }
}
