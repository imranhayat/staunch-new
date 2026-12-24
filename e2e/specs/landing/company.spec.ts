import { test } from '../../fixtures';

test.describe('Company page', () => {
  test('shows the About page sections in order', async ({ companyPage }) => {
    await companyPage.goto();
    await companyPage.expectLoaded();
    await companyPage.expectSectionsInOrder();
    await companyPage.expectIntroCtas();
  });

  test('lists the five outcome figures', async ({ companyPage }) => {
    await companyPage.goto();
    for (const figure of ['50+', '9+', '$50M+', '15+', '100K+']) {
      await companyPage.expectOutcome(figure);
    }
  });

  test('shows the four values, three engagement models and the team reel', async ({
    companyPage,
  }) => {
    await companyPage.goto();
    await companyPage.expectValueCards(['Excellence', 'Passion', 'Diversity', 'Innovation']);
    await companyPage.expectModels(['Fixed Cost', 'Staff Augmentation', 'Time & Material']);
    await companyPage.expectTeamReel();
  });

  test('a settled chapter book opens its text on hover', async ({ companyPage }) => {
    await companyPage.goto();
    await companyPage.expectRingSettled();
    await companyPage.expectChapterOpensOnHover(
      '2017: One person, one laptop',
      'Started with one person and one laptop.',
    );
  });
});

test.describe('Company page with motion', () => {
  test.use({ contextOptions: { reducedMotion: 'no-preference' } });

  test('the story ring settles on the button', async ({ companyPage }) => {
    await companyPage.goto();
    await companyPage.openStoryChapters();
    await companyPage.expectChapterOpensOnHover(
      '2022: All in on US healthcare',
      'We stopped trying to be everything to everyone.',
    );
  });

  test('a focused chapter book opens and Escape closes it', async ({ companyPage }) => {
    await companyPage.goto();
    await companyPage.openStoryChapters();
    await companyPage.expectChapterOpensOnFocus('2020: We kept shipping');
  });

  test('the value cards deal out as the section scrolls', async ({ companyPage }) => {
    await companyPage.goto();
    await companyPage.expectValueCardsDealWithScroll('Excellence');
  });
});

test.describe('Company page on a phone', () => {
  test.use({ viewport: { height: 844, width: 390 } });

  test('lists the six chapters instead of the ring', async ({ companyPage }) => {
    await companyPage.goto();
    await companyPage.expectChapterList(['2017', '2020', '2022', '2024', '2026', 'Today']);
  });
});
