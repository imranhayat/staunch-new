import { expect, test as base } from '@playwright/test';

import { AiPage } from '../page-object/AiPage';
import { CaseStudyPage } from '../page-object/CaseStudyPage';
import { DesignSystemPage } from '../page-object/DesignSystemPage';
import { HealthtechPage } from '../page-object/HealthtechPage';
import { LandingPage } from '../page-object/LandingPage';
import { NavbarPage } from '../page-object/NavbarPage';
import { OurWorkPage } from '../page-object/OurWorkPage';
import { ProptechPage } from '../page-object/ProptechPage';
import { SeoPage } from '../page-object/SeoPage';

type Pages = {
  aiPage: AiPage;
  caseStudyPage: CaseStudyPage;
  designSystemPage: DesignSystemPage;
  healthtechPage: HealthtechPage;
  landingPage: LandingPage;
  navbarPage: NavbarPage;
  ourWorkPage: OurWorkPage;
  proptechPage: ProptechPage;
  seoPage: SeoPage;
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
  caseStudyPage: async ({ page }, use) => {
    await use(new CaseStudyPage(page));
  },
  designSystemPage: async ({ page }, use) => {
    await use(new DesignSystemPage(page));
  },
  healthtechPage: async ({ page }, use) => {
    await use(new HealthtechPage(page));
  },
  landingPage: async ({ page }, use) => {
    await use(new LandingPage(page));
  },
  navbarPage: async ({ page }, use) => {
    await use(new NavbarPage(page));
  },
  ourWorkPage: async ({ page }, use) => {
    await use(new OurWorkPage(page));
  },
  proptechPage: async ({ page }, use) => {
    await use(new ProptechPage(page));
  },
  seoPage: async ({ page }, use) => {
    await use(new SeoPage(page));
  },
});

export { expect } from '@playwright/test';
