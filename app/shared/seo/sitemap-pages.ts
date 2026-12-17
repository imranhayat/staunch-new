import type { SeoPage } from './pages';
import { CASE_STUDY_SEO, SEO_PAGES } from './pages';
import { PLACEHOLDER_PAGES } from './placeholder-pages';

/** Every URL listed in `sitemap.xml`. */
export const SITEMAP_PAGES: readonly SeoPage[] = [
  SEO_PAGES.home,
  SEO_PAGES.ai,
  SEO_PAGES.healthtech,
  SEO_PAGES.edtech,
  SEO_PAGES.proptech,
  SEO_PAGES.ourWork,
  SEO_PAGES.privacy,
  ...Object.values(CASE_STUDY_SEO),
  ...PLACEHOLDER_PAGES.filter((page) => page.inSitemap),
];
