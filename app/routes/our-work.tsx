import { OurWorkPage } from '@/features/landing';
import { breadcrumbSchema, buildMeta, organizationSchema, SEO_PAGES } from '@/shared/seo';

import type { Route } from './+types/our-work';

export function meta({}: Route.MetaArgs) {
  const page = SEO_PAGES.ourWork;

  return buildMeta(page, {
    jsonLd: [
      organizationSchema,
      breadcrumbSchema([
        { name: 'Home', path: SEO_PAGES.home.path },
        { name: 'Our work', path: page.path },
      ]),
    ],
  });
}

export default function OurWork() {
  return <OurWorkPage />;
}
