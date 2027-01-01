import { expect, test as base } from '@playwright/test';

import { AiPage } from '../page-object/AiPage';
import { CaseStudyPage } from '../page-object/CaseStudyPage';
import { CompanyPage } from '../page-object/CompanyPage';
import { CustomSoftwarePage } from '../page-object/CustomSoftwarePage';
import { DesignSystemPage } from '../page-object/DesignSystemPage';
import { EdtechPage } from '../page-object/EdtechPage';
import { HealthtechPage } from '../page-object/HealthtechPage';
import { LandingPage } from '../page-object/LandingPage';
import { MobileAppPage } from '../page-object/MobileAppPage';
import { NavbarPage } from '../page-object/NavbarPage';
import { OurWorkPage } from '../page-object/OurWorkPage';
import { ProptechPage } from '../page-object/ProptechPage';
import { SeoPage } from '../page-object/SeoPage';
import { WebAppPage } from '../page-object/WebAppPage';

type Pages = {
  aiPage: AiPage;
  caseStudyPage: CaseStudyPage;
  companyPage: CompanyPage;
  designSystemPage: DesignSystemPage;
  healthtechPage: HealthtechPage;
  landingPage: LandingPage;
  navbarPage: NavbarPage;
  ourWorkPage: OurWorkPage;
  edtechPage: EdtechPage;
  proptechPage: ProptechPage;
  seoPage: SeoPage;
  mobileAppPage: MobileAppPage;
  customSoftwarePage: CustomSoftwarePage;
  webAppPage: WebAppPage;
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
  companyPage: async ({ page }, use) => {
    await use(new CompanyPage(page));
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
  edtechPage: async ({ page }, use) => {
    await use(new EdtechPage(page));
  },
  proptechPage: async ({ page }, use) => {
    await use(new ProptechPage(page));
  },
  seoPage: async ({ page }, use) => {
    await use(new SeoPage(page));
  },
  customSoftwarePage: async ({ page }, use) => {
    await use(new CustomSoftwarePage(page));
  },
  mobileAppPage: async ({ page }, use) => {
    await use(new MobileAppPage(page));
  },
  webAppPage: async ({ page }, use) => {
    await use(new WebAppPage(page));
  },
});

export { expect } from '@playwright/test';
