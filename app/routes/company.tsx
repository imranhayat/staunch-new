import { CompanyPage } from '@/features/landing';
import { breadcrumbSchema, buildMeta, organizationSchema, SEO_PAGES } from '@/shared/seo';

import type { Route } from './+types/company';

export function meta({}: Route.MetaArgs) {
  const page = SEO_PAGES.company;

  return buildMeta(page, {
    jsonLd: [
      organizationSchema,
      breadcrumbSchema([
        { name: 'Home', path: SEO_PAGES.home.path },
        { name: 'Company', path: page.path },
      ]),
    ],
  });
}

export default function Company() {
  return <CompanyPage />;
}
