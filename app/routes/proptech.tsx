import { getFaqCategory, ProptechPage } from '@/features/landing';
import {
  breadcrumbSchema,
  buildMeta,
  faqSchema,
  organizationSchema,
  SEO_PAGES,
  serviceSchema,
} from '@/shared/seo';

import type { Route } from './+types/proptech';

export function meta({}: Route.MetaArgs) {
  const page = SEO_PAGES.proptech;

  return buildMeta(page, {
    jsonLd: [
      organizationSchema,
      serviceSchema({
        description: page.description,
        offers: [
          'Showing & Booking Apps',
          'Real estate CRM',
          'MLS & listing platforms',
          'Investment Analysis',
          'Property & lease management',
        ],
        offersName: 'PropTech Software Development',
        path: page.path,
        serviceType: 'Custom Real Estate Software Development',
      }),
      breadcrumbSchema([
        { name: 'Home', path: SEO_PAGES.home.path },
        { name: 'Industries', path: '/industries' },
        { name: 'PropTech', path: page.path },
      ]),
      faqSchema(getFaqCategory('proptech').items),
    ],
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

export default function Healthtech() {
  return <ProptechPage />;
}
