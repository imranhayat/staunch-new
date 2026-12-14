import type { MetaDescriptor } from 'react-router';

import { SITE_NAME } from '../site/constants';
import { absoluteUrl, SITE_LOCALE } from './constants';
import type { SeoPage } from './pages';

const OG_IMAGE_SIZE = { height: '630', width: '1200' } as const;
const ROBOTS_INDEX = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

interface BuildMetaOptions {
  /** Structured data objects, one `<script type="application/ld+json">` each. */
  jsonLd?: readonly Record<string, unknown>[];
}

/**
 * Every tag an indexable page needs: title, description, canonical, robots, Open Graph, Twitter card and JSON-LD.
 * A route's `meta()` returns this, because a leaf route's meta replaces its parents'.
 */
export function buildMeta(page: SeoPage, { jsonLd = [] }: BuildMetaOptions = {}): MetaDescriptor[] {
  const url = absoluteUrl(page.path);
  const image = absoluteUrl(page.image);

  return [
    { title: page.title },
    { content: page.description, name: 'description' },
    { href: url, rel: 'canonical', tagName: 'link' },
    { content: ROBOTS_INDEX, name: 'robots' },
    { content: 'website', property: 'og:type' },
    { content: SITE_NAME, property: 'og:site_name' },
    { content: SITE_LOCALE, property: 'og:locale' },
    { content: page.title, property: 'og:title' },
    { content: page.description, property: 'og:description' },
    { content: url, property: 'og:url' },
    { content: image, property: 'og:image' },
    { content: OG_IMAGE_SIZE.width, property: 'og:image:width' },
    { content: OG_IMAGE_SIZE.height, property: 'og:image:height' },
    { content: page.imageAlt, property: 'og:image:alt' },
    { content: 'summary_large_image', name: 'twitter:card' },
    { content: page.title, name: 'twitter:title' },
    { content: page.description, name: 'twitter:description' },
    { content: image, name: 'twitter:image' },
    { content: page.imageAlt, name: 'twitter:image:alt' },
    ...jsonLd.map((data) => ({ 'script:ld+json': data })),
  ];
}

/** For pages that must stay out of search results (internal tools, error pages). */
export function buildNoIndexMeta(title: string, description: string): MetaDescriptor[] {
  return [
    { title },
    { content: description, name: 'description' },
    { content: 'noindex, nofollow', name: 'robots' },
  ];
}
