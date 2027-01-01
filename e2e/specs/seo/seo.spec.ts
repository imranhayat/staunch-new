import { expect, test } from '../../fixtures';

test.describe('search tags', () => {
  test('home page carries the full tag set', async ({ seoPage }) => {
    await seoPage.goto('/');
    await seoPage.expectIndexable('/', /Custom Software Development Company/);
    await seoPage.expectSocialTags('/');
    await seoPage.expectJsonLdTypes(['FAQPage', 'Organization', 'WebSite']);
  });

  test('ai page carries the full tag set', async ({ seoPage }) => {
    await seoPage.goto('/services/ai-development-services');
    await seoPage.expectIndexable(
      '/services/ai-development-services',
      /Artificial Intelligence & Machine Learning Services/,
    );
    await seoPage.expectSocialTags('/services/ai-development-services');
    await seoPage.expectJsonLdTypes(['BreadcrumbList', 'FAQPage', 'Organization', 'Service']);
  });

  test('design system stays out of search results', async ({ seoPage }) => {
    await seoPage.goto('/design-system');
    await seoPage.expectNoIndex();
  });
});

test.describe('crawler files', () => {
  test('robots.txt blocks the design system and names the sitemap', async ({ seoPage }) => {
    const { body, status } = await seoPage.fetchText('/robots.txt');
    expect(status).toBe(200);
    expect(body).toContain('Disallow: /design-system');
    expect(body).toContain('Sitemap: https://staunch.co/sitemap.xml');
  });

  test('sitemap lists the public pages only', async ({ seoPage }) => {
    const { body, contentType, status } = await seoPage.fetchText('/sitemap.xml');
    expect(status).toBe(200);
    expect(contentType).toContain('xml');
    expect(body).toContain('<loc>https://staunch.co/</loc>');
    expect(body).toContain('<loc>https://staunch.co/services/ai-development-services</loc>');
    expect(body).toContain('<loc>https://staunch.co/privacy-policy</loc>');
    expect(body).toContain('<loc>https://staunch.co/our-work</loc>');
    expect(body).toContain('<loc>https://staunch.co/industries/healthtech</loc>');
    for (const slug of ['bliv', 'instashowing', 'homebldr', 'karpa', 'backops', 'saferhealth']) {
      expect(body).toContain(`<loc>https://staunch.co/case-studies/${slug}</loc>`);
    }
    expect(body).not.toContain('/case-studies/fiverr');
    expect(body).not.toContain('design-system');
    expect(body).not.toContain('/faqs');
    expect(body).toContain('<loc>https://staunch.co/company</loc>');
    expect(body).not.toContain('/contact-us');
    expect(body).toContain('<loc>https://staunch.co/services/web-app-development</loc>');
  });
});

test.describe('unknown and old urls', () => {
  test('an unknown url answers 404 and is noindex', async ({ seoPage }) => {
    const { status } = await seoPage.fetchText('/no-such-page');
    expect(status).toBe(404);
    await seoPage.goto('/no-such-page');
    await seoPage.expectNoIndex();
    await seoPage.expectSiteNotFound();
  });

  test('an unknown case study answers 404, a coming soon one 200 and noindex', async ({
    seoPage,
  }) => {
    expect((await seoPage.fetchText('/case-studies/no-such-study')).status).toBe(404);
    expect((await seoPage.fetchText('/case-studies/fiverr')).status).toBe(200);
    await seoPage.goto('/case-studies/fiverr');
    await seoPage.expectNoIndex();
  });

  test('the removed /ai address answers 404', async ({ seoPage }) => {
    const { status } = await seoPage.fetchText('/ai');
    expect(status).toBe(404);
  });
});

test.describe('pages kept from the old site', () => {
  for (const [path, title] of [
    ['/contact-us', /Get in Touch with our Technology Experts - Staunch/],
    ['/services', /Software Development Services Company - Staunch/],
    ['/services/user-experience-design', /UI\/UX Design and Development Services \| Staunch/],
  ] as const) {
    test(`${path} keeps its old title and shows the coming soon page`, async ({ seoPage }) => {
      await seoPage.goto(path);
      await seoPage.expectIndexable(path.replace(/\/$/, ''), title);
      await seoPage.expectComingSoon();
    });
  }

  test('a click on a link to a coming soon page opens it, not the 404 page', async ({
    seoPage,
  }) => {
    await seoPage.goto('/');
    await seoPage.openPhoneMenuLink('What we do', 'View all services');
    await seoPage.expectPath('/services');
    await seoPage.expectComingSoon();
  });

  test('/services/web-app-development shows the Web App page with its old title', async ({
    seoPage,
  }) => {
    await seoPage.goto('/services/web-app-development');
    await seoPage.expectIndexable(
      '/services/web-app-development',
      /Web App Development Services \| Staunch/,
    );
    await seoPage.expectJsonLdTypes(['BreadcrumbList', 'Organization', 'Service']);
  });

  test('/services/mobile-app-development shows the Mobile App page with its old title', async ({
    seoPage,
  }) => {
    await seoPage.goto('/services/mobile-app-development');
    await seoPage.expectIndexable(
      '/services/mobile-app-development',
      /Mobile App Development Services \| Staunch/,
    );
    await seoPage.expectJsonLdTypes(['BreadcrumbList', 'Organization', 'Service']);
  });

  test('/services/custom-software-development shows the Custom Software page with its old title', async ({
    seoPage,
  }) => {
    await seoPage.goto('/services/custom-software-development');
    await seoPage.expectIndexable(
      '/services/custom-software-development',
      /Custom Software Development Services - Staunch/,
    );
    await seoPage.expectJsonLdTypes(['BreadcrumbList', 'Organization', 'Service']);
  });

  test('/company shows the About page with its own title', async ({ seoPage }) => {
    await seoPage.goto('/company');
    await seoPage.expectIndexable('/company', /A Team of Reliable Software Developers - Staunch/);
    await seoPage.expectJsonLdTypes(['BreadcrumbList', 'Organization']);
  });

  test('/industries/healthtech keeps its old title and shows the built page', async ({
    seoPage,
  }) => {
    await seoPage.goto('/industries/healthtech');
    await seoPage.expectIndexable(
      '/industries/healthtech',
      /Custom Healthcare Software Development Services - Staunch/,
    );
  });

  test('privacy policy shows the old policy text', async ({ seoPage }) => {
    await seoPage.goto('/privacy-policy');
    await seoPage.expectIndexable('/privacy-policy', /Privacy Policy \| Staunch/);
    await seoPage.expectPrivacyPolicy();
  });
});

test('the footer terms of service link opens the privacy policy', async ({ seoPage }) => {
  await seoPage.goto('/');
  await seoPage.openTermsOfService();
  await seoPage.expectPath('/privacy-policy');
  await seoPage.expectPrivacyPolicy();
});
