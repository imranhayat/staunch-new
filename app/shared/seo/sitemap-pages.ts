import type { SeoPage } from './pages';
import { CASE_STUDY_SEO, SEO_PAGES } from './pages';

/** Every URL listed in `sitemap.xml`: the built pages. Coming-soon placeholders stay out until their design ships. */
export const SITEMAP_PAGES: readonly SeoPage[] = [
  SEO_PAGES.home,
  SEO_PAGES.ai,
  SEO_PAGES.webApp,
  SEO_PAGES.mobileApp,
  SEO_PAGES.customSoftware,
  SEO_PAGES.healthtech,
  SEO_PAGES.edtech,
  SEO_PAGES.proptech,
  SEO_PAGES.ourWork,
  SEO_PAGES.company,
  SEO_PAGES.privacy,
  ...Object.values(CASE_STUDY_SEO),
];
