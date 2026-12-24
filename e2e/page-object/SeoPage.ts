import { expect, type Page } from '@playwright/test';

import { BasePage } from './BasePage';

const SITE_URL = 'https://staunch.co';

export class SeoPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async expectIndexable(path: string, title: RegExp) {
    await expect(this.page).toHaveTitle(title);
    await expect(this.page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      `${SITE_URL}${path}`,
    );
    await expect(this.page.locator('meta[name="robots"]')).toHaveAttribute(
      'content',
      /^index, follow/,
    );
    await expect(this.page.locator('meta[name="description"]')).toHaveAttribute(
      'content',
      /.{50,}/,
    );
  }

  async expectSocialTags(path: string) {
    await expect(this.page.locator('meta[property="og:url"]')).toHaveAttribute(
      'content',
      `${SITE_URL}${path}`,
    );
    await expect(this.page.locator('meta[property="og:type"]')).toHaveAttribute(
      'content',
      'website',
    );
    await expect(this.page.locator('meta[property="og:image"]')).toHaveAttribute(
      'content',
      /^https:\/\/staunch\.co\/images\/og\/.+\.jpg$/,
    );
    await expect(this.page.locator('meta[name="twitter:card"]')).toHaveAttribute(
      'content',
      'summary_large_image',
    );
  }

  async expectNoIndex() {
    await expect(this.page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  }

  async expectJsonLdTypes(types: string[]) {
    const found = await this.page
      .locator('script[type="application/ld+json"]')
      .evaluateAll((nodes) =>
        nodes.map((node) => JSON.parse(node.textContent ?? '{}')['@type'] as string),
      );
    expect(found.sort()).toEqual([...types].sort());
  }

  async fetchText(path: string) {
    const response = await this.page.request.get(path);
    return {
      body: await response.text(),
      contentType: response.headers()['content-type'] ?? '',
      status: response.status(),
    };
  }

  /** Opens a link of the page in the app, as a click does, with no full page load. */
  async clickLink(name: string | RegExp) {
    await this.page.getByRole('link', { name }).first().click();
  }

  async expectComingSoon() {
    await expect(this.page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(
      this.page.getByRole('heading', { level: 2, name: 'This page is coming soon' }),
    ).toBeVisible();
    await expect(this.page.getByRole('img', { name: 'A crane building a new page' })).toBeVisible();
  }

  async expectPrivacyPolicy() {
    await expect(
      this.page.getByRole('heading', { level: 1, name: 'Privacy & Security Policy' }),
    ).toBeVisible();
    await expect(this.page.getByRole('heading', { level: 2, name: 'Introduction' })).toBeVisible();
    await expect(
      this.page.getByRole('heading', { level: 2, name: 'Adequate Security Measures' }),
    ).toBeVisible();
  }

  async openTermsOfService() {
    const link = this.page.getByRole('link', { name: 'terms of service' });
    await link.scrollIntoViewIfNeeded();
    await link.click();
  }

  async expectSiteNotFound() {
    await expect(
      this.page.getByRole('heading', { level: 1, name: 'Page not found' }),
    ).toBeVisible();
    await expect(this.page.getByRole('navigation', { name: 'Primary' })).toBeVisible();
    await expect(this.page.getByRole('contentinfo')).toBeVisible();
    await expect(this.page.getByRole('link', { name: 'Back to home' })).toBeVisible();
  }
}
