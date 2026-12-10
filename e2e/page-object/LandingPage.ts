import { expect, type Page } from '@playwright/test';

import { BasePage } from './BasePage';

export class LandingPage extends BasePage {
  readonly heading = this.page.getByRole('heading', { level: 1 });
  readonly primaryCta = this.page.getByRole('link', { name: 'Book a discovery call' });
  readonly secondaryCta = this.page.getByRole('link', { name: 'View our work' });
  readonly menuButton = this.page.getByRole('button', { name: /menu/i });
  readonly menuDialog = this.page.getByRole('dialog');
  readonly desktopNav = this.page.getByRole('navigation', { name: 'Primary' });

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
}
