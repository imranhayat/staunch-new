import { getFaqCategory, LandingPage } from '@/features/landing';
import { buildMeta, faqSchema, organizationSchema, SEO_PAGES, websiteSchema } from '@/shared/seo';

import type { Route } from './+types/landing';

export function meta({}: Route.MetaArgs) {
  return buildMeta(SEO_PAGES.home, {
    jsonLd: [organizationSchema, websiteSchema, faqSchema(getFaqCategory('home').items)],
  });
}

export default function Landing() {
  return <LandingPage />;
}
