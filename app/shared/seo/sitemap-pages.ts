import type { SeoPage } from './pages';
import { SEO_PAGES } from './pages';
import { PLACEHOLDER_PAGES } from './placeholder-pages';

/** Every URL listed in `sitemap.xml`. */
export const SITEMAP_PAGES: readonly SeoPage[] = [
  SEO_PAGES.home,
  SEO_PAGES.ai,
  SEO_PAGES.privacy,
  ...PLACEHOLDER_PAGES.filter((page) => page.inSitemap),
];
