import { test } from '../../fixtures';

const WIDTHS = [320, 390, 768, 1024, 1440];

test.describe('Case study pages', () => {
  test('Bliv renders its sections', async ({ caseStudyPage }) => {
    await caseStudyPage.goto('bliv');
    await caseStudyPage.expectLoaded('Bliv');
    await caseStudyPage.expectTitle('Bliv Case Study: GLP-1 Telehealth Platform | Staunch');
    await caseStudyPage.expectSectionHeadings([
      'The Challenge',
      'The Solution',
      'Integrations',
      'Tech stack',
      'More Case Studies',
    ]);
  });

  test('the navbar uses the dark-text bar on case studies and the light bar elsewhere', async ({
    caseStudyPage,
  }) => {
    await caseStudyPage.goto('bliv');
    await caseStudyPage.expectNavbarTone('on-light');
    await caseStudyPage.goto('fiverr');
    await caseStudyPage.expectNavbarTone('on-dark');
  });

  test('the fixed navbar switches tone as the page scrolls between light and dark', async ({
    caseStudyPage,
  }) => {
    await caseStudyPage.goto('bliv');
    await caseStudyPage.expectNavbarTone('on-light');
    await caseStudyPage.scrollToBottom();
    await caseStudyPage.expectNavbarTone('on-dark');
    await caseStudyPage.scrollToTop();
    await caseStudyPage.expectNavbarTone('on-light');
  });

  test('Patient Flow stays hidden until its step is reached', async ({ caseStudyPage, page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await caseStudyPage.allowMotion();
    await caseStudyPage.goto('bliv');
    await caseStudyPage.scrollToSolution();
    await caseStudyPage.expectStoryStepClipped('flow');
  });

  test('Instashowing renders its sections', async ({ caseStudyPage }) => {
    await caseStudyPage.goto('instashowing');
    await caseStudyPage.expectLoaded('Instashowing');
    await caseStudyPage.expectSectionHeadings([
      'The Challenge',
      'The Solution',
      'More Case Studies',
    ]);
  });

  test('Homebldr renders its sections', async ({ caseStudyPage }) => {
    await caseStudyPage.goto('homebldr');
    await caseStudyPage.expectLoaded('Homebldr');
    await caseStudyPage.expectSectionHeadings([
      'The Challenge',
      'The Solution',
      'More Case Studies',
    ]);
    await caseStudyPage.expectSummary('Built Homebldr, an AI-powered financing platform');
    await caseStudyPage.expectChallengeRows(5);
  });

  test('related cases link to their pages', async ({ caseStudyPage }) => {
    await caseStudyPage.goto('bliv');
    await caseStudyPage.expectRelatedLink('Stellar GRE', '/case-studies/stellargre');
    await caseStudyPage.expectRelatedLink('Parafrugal', '/case-studies/parafrugal');
  });

  test('Karpa renders its sections', async ({ caseStudyPage }) => {
    await caseStudyPage.goto('karpa');
    await caseStudyPage.expectLoaded('Karpa Health');
    await caseStudyPage.expectSectionHeadings([
      'The Challenge',
      'The Solution',
      'How Care Flows',
      'More Case Studies',
    ]);
    await caseStudyPage.expectChallengeRows(6);
  });

  test('BackOps renders its sections', async ({ caseStudyPage }) => {
    await caseStudyPage.goto('backops');
    await caseStudyPage.expectLoaded('BackOps');
    await caseStudyPage.expectTitle('BackOps Case Study: AI Supply Chain Automation | Staunch');
    await caseStudyPage.expectSectionHeadings([
      'The Challenge',
      'The Solution',
      'More Case Studies',
    ]);
    await caseStudyPage.expectSummary(
      'Building Relay, AI agents that run claims and customer operations.',
    );
    await caseStudyPage.expectChallengeRows(6);
  });

  test('Safer Health renders its sections', async ({ caseStudyPage }) => {
    await caseStudyPage.goto('saferhealth');
    await caseStudyPage.expectLoaded('Safer Health');
    await caseStudyPage.expectTitle('Safer Health Case Study: Pharmacy Platform | Staunch');
    await caseStudyPage.expectSectionHeadings([
      'The Challenge',
      'The Solution',
      'More Case Studies',
    ]);
    await caseStudyPage.expectSummary('One platform for providers, pharmacies and patients.');
    await caseStudyPage.expectChallengeRows(6);
  });

  test('a case study without a page yet shows coming soon', async ({ caseStudyPage }) => {
    await caseStudyPage.goto('fiverr');
    await caseStudyPage.expectComingSoon('Fiverr AI Tool');
  });

  for (const slug of ['bliv', 'instashowing', 'homebldr', 'karpa', 'backops', 'saferhealth']) {
    for (const width of WIDTHS) {
      test(`${slug} does not overflow sideways at ${width}px`, async ({ caseStudyPage, page }) => {
        await page.setViewportSize({ width, height: 900 });
        await caseStudyPage.goto(slug);
        await caseStudyPage.expectNoHorizontalOverflow();
      });
    }
  }
});
