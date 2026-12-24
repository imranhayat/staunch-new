import { test } from '../../fixtures';

const WIDTHS = [320, 390, 768, 1024, 1440];

test.describe('Healthtech page', () => {
  test('renders without a session', async ({ healthtechPage }) => {
    await healthtechPage.goto();
    await healthtechPage.expectLoaded();
    await healthtechPage.expectTitle('Custom Healthcare Software Development Services - Staunch');
  });

  test('lists every section', async ({ healthtechPage }) => {
    await healthtechPage.goto();
    await healthtechPage.expectSectionHeadings([
      'What We Help You Do',
      'Healthtech case studies',
      'Customized for your business logic',
      'Compliance that holds up',
      'What our partners say about us',
      'Everything You’re Wondering',
    ]);
  });

  test('the four case study cards link to their pages', async ({ healthtechPage }) => {
    await healthtechPage.goto();
    await healthtechPage.expectCaseStudyLink('Bliv', '/case-studies/bliv');
    await healthtechPage.expectCaseStudyLink('Karpa Health', '/case-studies/karpa');
    await healthtechPage.expectCaseStudyLink('Safer Health', '/case-studies/saferhealth');
    await healthtechPage.expectCaseStudyLink('Sparrowell', '/case-studies/sparrowell');
  });

  test('the business logic tabs switch the panel by click and by arrow key', async ({
    healthtechPage,
  }) => {
    await healthtechPage.goto();
    await healthtechPage.expectTabSelected('Telehealth & GLP-1 Platforms');
    await healthtechPage.expectPanel(
      'Telehealth & GLP-1 Platforms',
      'See Bliv: 0 to MVP in 60',
      '/case-studies/bliv',
    );
    await healthtechPage.selectTab('HRT & Rx Routing Systems');
    await healthtechPage.expectPanel(
      'HRT & Rx Routing Systems',
      'See Our SaferHealth Work',
      '/case-studies/saferhealth',
    );
    await healthtechPage.pressTabKey('HRT & Rx Routing Systems', 'ArrowRight');
    await healthtechPage.expectTabSelected('Care Management & Patient Portals');
    await healthtechPage.pressTabKey('Care Management & Patient Portals', 'End');
    await healthtechPage.expectTabSelected('Healthcare Marketplaces');
  });

  test('shows the five compliance cards', async ({ healthtechPage }) => {
    await healthtechPage.goto();
    await healthtechPage.expectComplianceCards([
      'Encrypted PHI storage',
      'Rolebased access control (RBAC)',
      'Business Associate Agreements (BAAs)',
      'Audit logging',
      'Secure Rx & patient-data routing',
    ]);
  });

  test('the hero button rolls its label on hover', async ({ healthtechPage, page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await healthtechPage.allowMotion();
    await healthtechPage.goto();
    await healthtechPage.expectHeroButtonRolls('Book a discovery call');
  });

  test('the compliance badges drop into the folder while the stage is scrolled', async ({
    healthtechPage,
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await healthtechPage.allowMotion();
    await healthtechPage.goto();
    await healthtechPage.expectComplianceBadgesDrop('Compliance that holds up', 'AICPA SOC');
  });

  test('the capability cards fly in while the stage is scrolled', async ({
    healthtechPage,
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await healthtechPage.allowMotion();
    await healthtechPage.goto();
    await healthtechPage.expectCapabilityCardsFlyIn(
      'Turn Scattered Patient Data Into One Compliant System',
      'Manage Multi-State Compliance Without Extra Headcount',
    );
  });

  test('the first FAQ question is open on load', async ({ healthtechPage }) => {
    await healthtechPage.goto();
    await healthtechPage.expectFaqOpenOnLoad('Is Staunch HIPAA compliant?');
  });

  for (const width of WIDTHS) {
    test(`has no horizontal overflow at ${width}px`, async ({ healthtechPage, page }) => {
      await page.setViewportSize({ width, height: 900 });
      await healthtechPage.goto();
      await healthtechPage.expectLoaded();
      await healthtechPage.expectNoHorizontalOverflow();
    });
  }
});

test.describe('Healthtech press strip', () => {
  test.use({ contextOptions: { reducedMotion: 'no-preference' } });

  test('the pause button stops the moving logos and play starts them again', async ({
    healthtechPage,
  }) => {
    await healthtechPage.useFakeClock();
    await healthtechPage.goto();
    await healthtechPage.expectPressMoves();
    await healthtechPage.pressPause.click();
    await healthtechPage.expectPressStill();
    await healthtechPage.pressPlay.click();
    await healthtechPage.expectPressMoves();
  });
});
