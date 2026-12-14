import { getFaqCategory, LandingPage } from '@/features/landing';
import { buildMeta, faqSchema, organizationSchema, SEO_PAGES, websiteSchema } from '@/shared/seo';

import type { Route } from './+types/landing';

export function meta({}: Route.MetaArgs) {
  return buildMeta(SEO_PAGES.home, {
    jsonLd: [organizationSchema, websiteSchema, faqSchema(getFaqCategory('home').items)],
  });
}

export function links() {
  return ['inter-tight-latin-wght-normal', 'dm-mono-latin-500-normal'].map((name) => ({
    rel: 'preload',
    href: `/fonts/${name}.woff2`,
    as: 'font',
    type: 'font/woff2',
    crossOrigin: 'anonymous' as const,
  }));
}

export default function Landing() {
  return <LandingPage />;
}
