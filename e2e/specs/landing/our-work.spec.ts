import { test } from '../../fixtures';

const CASES = [
  ['Bliv', '/case-studies/bliv'],
  ['Karpa Health', '/case-studies/karpa'],
  ['Safer Health', '/case-studies/saferhealth'],
  ['Sparrowell', '/case-studies/sparrowell'],
  ['Instashowing', '/case-studies/instashowing'],
  ['Homebldr', '/case-studies/homebldr'],
  ['Resolv by Repair Pricer', '/case-studies/repairpricer'],
  ['StellarGRE', '/case-studies/stellargre'],
  ['ScholarDen', '/case-studies/scholarden'],
  ['BackOps', '/case-studies/backops'],
  ['Write Now AI', '/case-studies/writenow'],
  ['Fiverr AI Tool', '/case-studies/fiverr'],
] as const;

test.describe('Our work page', () => {
  test('lists every case study card with its page link', async ({ ourWorkPage }) => {
    await ourWorkPage.goto();
    await ourWorkPage.expectLoaded();
    await ourWorkPage.expectTitle('Our Portfolio & Case Studies | Staunch');
    await ourWorkPage.expectCaseCount(CASES.length);
    for (const [title, href] of CASES) {
      await ourWorkPage.expectCaseLink(title, href);
    }
  });

  test('the navbar Our work link opens it', async ({ navbarPage, ourWorkPage, page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await navbarPage.goto();
    await navbarPage.ourWork.click();
    await ourWorkPage.expectPath('/our-work');
    await ourWorkPage.expectLoaded();
  });

  test('View All in More Case Studies opens it', async ({ caseStudyPage, ourWorkPage }) => {
    await caseStudyPage.goto('bliv');
    await ourWorkPage.openViewAllFromCaseStudy();
    await ourWorkPage.expectPath('/our-work');
    await ourWorkPage.expectLoaded();
  });
});
