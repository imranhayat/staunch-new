import { expect, type Page } from '@playwright/test';

import { BasePage } from './BasePage';

export class HealthtechPage extends BasePage {
  readonly heading = this.page.getByRole('heading', { level: 1 });
  readonly capabilities = this.page.locator('#healthtech-capabilities');
  readonly showcase = this.page.locator('#healthtech-showcase');
  readonly press = this.page.getByText('As seen in').locator('..');
  readonly pressPause = this.press.getByRole('button', { name: /pause scrolling content/i });
  readonly pressPlay = this.press.getByRole('button', { name: /play scrolling content/i });
  readonly faq = this.page.getByRole('region', { name: /everything you.re wondering/i });

  constructor(page: Page) {
    super(page);
  }

  /** The pause chip is only visible to keyboard users (it shows on focus), so it is used from the keyboard. */
  async pausePress() {
    await this.pressPause.focus();
    await this.pressPause.press('Enter');
  }

  async playPress() {
    await this.pressPlay.focus();
    await this.pressPlay.press('Enter');
  }

  goto() {
    return super.goto('/industries/healthtech');
  }

  async expectLoaded() {
    await expect(this.heading).toContainText('Fastest-Growing');
    await expect(this.heading).toContainText('HealthTech Platforms');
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

  tab(name: string) {
    return this.showcase.getByRole('tab', { name, exact: true });
  }

  async expectTabSelected(name: string) {
    await expect(this.tab(name)).toHaveAttribute('aria-selected', 'true');
  }

  async selectTab(name: string) {
    await this.tab(name).scrollIntoViewIfNeeded();
    // The page is server-rendered, so a click before hydration is lost; retry until the tab opens.
    await expect(async () => {
      await this.tab(name).click();
      await expect(this.tab(name)).toHaveAttribute('aria-selected', 'true', { timeout: 1000 });
    }).toPass();
  }

  async expectPanel(title: string, linkName: string, href: string) {
    const panel = this.showcase.getByRole('tabpanel');
    await expect(panel.getByRole('heading', { level: 3, name: title })).toBeVisible();
    await expect(panel.getByRole('link', { name: linkName })).toHaveAttribute('href', href);
  }

  async pressTabKey(name: string, key: string) {
    await this.tab(name).focus();
    await this.page.keyboard.press(key);
  }

  async expectCaseStudyLink(title: string, href: string) {
    await expect(
      this.page.getByRole('link', { name: `View case study: ${title}` }),
    ).toHaveAttribute('href', href);
  }

  async expectComplianceCards(titles: string[]) {
    for (const title of titles) {
      await expect(this.page.getByRole('article').filter({ hasText: title })).toBeAttached();
    }
  }

  allowMotion() {
    return this.page.emulateMedia({ reducedMotion: 'no-preference' });
  }

  /** A site button rolls its label up one line (24px at the large size) on hover and back when the pointer leaves. */
  async expectHeroButtonRolls(name: string) {
    const button = this.page.getByRole('link', { name });
    const stack = button.locator('[data-slot="button-label"] > span');
    await expect(stack).toHaveCSS('transform', 'none');
    await button.hover();
    await expect(stack).toHaveCSS('transform', 'matrix(1, 0, 0, 1, 0, -24)');
    await this.page.mouse.move(0, 0);
    await expect(stack).toHaveCSS('transform', 'none');
  }

  /** The title sits under the folder: out of view while the badges wait, in view once they have dropped in. */
  async expectComplianceBadgesDrop(title: string, badge: string) {
    const section = this.page.locator('#healthtech-compliance');
    const heading = section.getByRole('heading', { level: 2, name: title });
    await expect(section.getByRole('img', { name: badge })).toBeAttached();
    await section.evaluate((node) => {
      window.scrollTo(0, node.getBoundingClientRect().top + window.scrollY);
    });
    await expect(heading).not.toBeInViewport();
    await section.evaluate((node) => {
      const track = node.firstElementChild as HTMLElement;
      window.scrollTo(
        0,
        track.getBoundingClientRect().bottom + window.scrollY - window.innerHeight,
      );
    });
    await expect(heading).toBeInViewport();
  }

  /** The cards fly in as the pinned stage is scrolled: none shows at the top, all nine at the bottom. */
  async expectCapabilityCardsFlyIn(first: string, last: string) {
    const firstCard = this.capabilities.getByText(first, { exact: true });
    const lastCard = this.capabilities.getByText(last, { exact: true });
    await this.capabilities.evaluate((section) => {
      window.scrollTo(0, section.getBoundingClientRect().top + window.scrollY);
    });
    await expect(firstCard).toBeHidden();
    await this.capabilities.evaluate((section) => {
      window.scrollTo(
        0,
        section.getBoundingClientRect().bottom + window.scrollY - window.innerHeight,
      );
    });
    await expect(firstCard).toBeVisible();
    await expect(lastCard).toBeVisible();
    await expect(lastCard).toHaveCSS('opacity', '1');
  }

  async expectFaqClosedOnLoad(question: string) {
    await expect(this.faq.getByRole('button', { name: question })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
  }

  /** Time is faked so the strip only moves when the test moves it. Call before `goto`. */
  useFakeClock() {
    return this.page.clock.install();
  }

  private pressFrame() {
    return this.press.evaluate((root) =>
      [...root.querySelectorAll('*')].map((node) => getComputedStyle(node).transform).join('|'),
    );
  }

  /** Moving the clock changes what the press strip draws. */
  async expectPressMoves() {
    await this.press.scrollIntoViewIfNeeded();
    await expect
      .poll(async () => {
        const before = await this.pressFrame();
        await this.page.clock.runFor(700);

        return before !== (await this.pressFrame());
      })
      .toBe(true);
  }

  /** Moving the clock leaves the press strip where it was. */
  async expectPressStill() {
    const before = await this.pressFrame();
    await this.page.clock.runFor(1500);
    expect(await this.pressFrame()).toBe(before);
  }
}
