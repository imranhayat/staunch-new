import { expect, test as base } from '@playwright/test';

import { AiPage } from '../page-object/AiPage';
import { DesignSystemPage } from '../page-object/DesignSystemPage';
import { LandingPage } from '../page-object/LandingPage';

type Pages = {
  aiPage: AiPage;
  designSystemPage: DesignSystemPage;
  landingPage: LandingPage;
};

export const test = base.extend<Pages>({
  // An uncaught error in the page is a bug even when the assertions still pass.
  page: async ({ page }, use) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));

    await use(page);

    expect(errors, 'uncaught errors in the page').toEqual([]);
  },
  aiPage: async ({ page }, use) => {
    await use(new AiPage(page));
  },
  designSystemPage: async ({ page }, use) => {
    await use(new DesignSystemPage(page));
  },
  landingPage: async ({ page }, use) => {
    await use(new LandingPage(page));
  },
});

export { expect } from '@playwright/test';
