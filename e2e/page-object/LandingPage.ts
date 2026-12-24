import { expect, type Page } from '@playwright/test';

import { BasePage } from './BasePage';

export class LandingPage extends BasePage {
  readonly heading = this.page.getByRole('heading', { level: 1 });
  readonly primaryCta = this.page.getByRole('link', { name: 'Book a discovery call' });
  readonly secondaryCta = this.page.getByRole('link', { name: 'View our work' });
  readonly menuButton = this.page.getByRole('button', { name: /menu/i });
  readonly menuDialog = this.page.getByRole('dialog');
  readonly desktopNav = this.page.getByRole('navigation', { name: 'Primary' });
  readonly whyStaunch = this.page.getByRole('region', { name: /why staunch/i });
  readonly testimonials = this.page.getByRole('region', { name: 'Testimonials' });
  readonly nextTestimonialButton = this.page.getByRole('button', { name: 'Next testimonial' });
  readonly teamSection = this.page.getByRole('region', { name: /real team/i });
  readonly heroLoop = this.page.getByTestId('hero-loop');
  readonly videoLightbox = this.page.getByRole('dialog', { name: /testimonial/i });

  constructor(page: Page) {
    super(page);
  }

  goto() {
    return super.goto('/');
  }

  async expectLoaded() {
    await expect(this.heading).toContainText('Scaling Businesses');
    await expect(this.primaryCta).toBeVisible();
  }

  async expectNoHorizontalOverflow() {
    const overflow = await this.page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  }

  async openMenu() {
    // The page is server-rendered, so a click before hydration is lost; retry until the dialog opens.
    await expect(async () => {
      await this.menuButton.click();
      await expect(this.menuDialog).toBeVisible({ timeout: 1000 });
    }).toPass();
  }

  async closeMenu() {
    await this.page.keyboard.press('Escape');
    await expect(this.menuDialog).toBeHidden();
  }

  async expectMenuLinks(names: string[]) {
    for (const name of names) {
      await expect(this.menuDialog.getByRole('link', { name })).toBeVisible();
    }
  }

  private trackTransform() {
    return this.testimonials
      .locator('> div')
      .evaluate((track) => (track as HTMLElement).style.transform);
  }

  async expectNextTestimonialMovesRow() {
    await this.testimonials.scrollIntoViewIfNeeded();
    const before = await this.trackTransform();
    // The page is server-rendered, so a click before hydration is lost; retry until the row moves.
    await expect(async () => {
      await this.nextTestimonialButton.click();
      expect(await this.trackTransform()).not.toBe(before);
    }).toPass();
  }

  async openVideoTestimonial() {
    await this.testimonials.scrollIntoViewIfNeeded();
    await expect(async () => {
      // The row drifts on its own, so the slide can be off screen or moving; dispatch the click instead of aiming at it.
      await this.testimonials
        .getByRole('button', { name: /^Play .*testimonial/ })
        .first()
        .dispatchEvent('click');
      await expect(this.videoLightbox).toBeVisible({ timeout: 1000 });
    }).toPass();
  }

  async expectVimeoPlayer() {
    await expect(this.videoLightbox.locator('iframe')).toHaveAttribute(
      'src',
      /^https:\/\/player\.vimeo\.com\/video\/\d+\?/,
    );
  }

  async closeVideoTestimonial() {
    await this.page.keyboard.press('Escape');
    await expect(this.videoLightbox).toBeHidden();
  }

  async expectWhyStaunchFigures(figures: string[]) {
    await expect(this.whyStaunch).toBeVisible();
    for (const figure of figures) {
      await expect(
        this.whyStaunch.locator('.sr-only').getByText(figure, { exact: true }),
      ).toBeAttached();
    }
  }

  async expectCaseStudyLink(title: string, href: string | RegExp, opensInNewTab: boolean) {
    const link = this.page.getByRole('link', { name: `View case study: ${title}` });
    await expect(link).toHaveAttribute('href', href);
    if (opensInNewTab) {
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toHaveAttribute('rel', /noopener/);
    } else {
      await expect(link).not.toHaveAttribute('target', '_blank');
    }
  }

  async expectSafeguardPill(label: string) {
    await expect(this.page.getByText(label, { exact: true })).toBeAttached();
  }

  async expectTeamPhotos(count: number) {
    await expect(this.teamSection.getByRole('img')).toHaveCount(count);
  }

  /** Opacity and transform of every box in the hero loop, as one string. */
  private loopFrame() {
    return this.heroLoop.evaluate((root) =>
      [...root.querySelectorAll('*')]
        .map((node) => {
          const style = getComputedStyle(node);

          return `${style.opacity} ${style.transform}`;
        })
        .join('|'),
    );
  }

  /** Time is faked so the loop only moves when the test moves it. Call before `goto`. */
  useFakeClock() {
    return this.page.clock.install();
  }

  async scrollToEnd() {
    await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  }

  async scrollToLoop() {
    await this.heroLoop.scrollIntoViewIfNeeded();
  }

  /** The loop is on screen, so moving the clock changes what it draws. */
  async expectLoopMoves() {
    await expect
      .poll(async () => {
        const before = await this.loopFrame();
        await this.page.clock.runFor(700);

        return before !== (await this.loopFrame());
      })
      .toBe(true);
  }

  /** The loop is off screen, so moving the clock leaves it where it stopped. */
  async expectLoopFrozen() {
    await expect
      .poll(async () => {
        const before = await this.loopFrame();
        await this.page.clock.runFor(700);

        return before === (await this.loopFrame());
      })
      .toBe(true);
  }
}
