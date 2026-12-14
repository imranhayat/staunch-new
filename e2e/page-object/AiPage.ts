import { expect, type Page } from '@playwright/test';

import { BasePage } from './BasePage';

export class AiPage extends BasePage {
  readonly heading = this.page.getByRole('heading', { level: 1 });
  readonly desktopNav = this.page.getByRole('navigation', { name: 'Primary' });
  readonly faq = this.page.getByRole('region', { name: /straight answers/i });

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
}
