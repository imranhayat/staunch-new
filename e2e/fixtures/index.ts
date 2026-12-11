import { expect, test as base } from '@playwright/test';

import { DesignSystemPage } from '../page-object/DesignSystemPage';
import { LandingPage } from '../page-object/LandingPage';

type Pages = {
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
  designSystemPage: async ({ page }, use) => {
    await use(new DesignSystemPage(page));
  },
  landingPage: async ({ page }, use) => {
    await use(new LandingPage(page));
  },
});

export { expect } from '@playwright/test';
