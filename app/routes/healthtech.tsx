import { getFaqCategory, HealthtechPage } from '@/features/landing';
import {
  breadcrumbSchema,
  buildMeta,
  faqSchema,
  organizationSchema,
  SEO_PAGES,
  serviceSchema,
} from '@/shared/seo';

import type { Route } from './+types/healthtech';

export function meta({}: Route.MetaArgs) {
  const page = SEO_PAGES.healthtech;

  return buildMeta(page, {
    jsonLd: [
      organizationSchema,
      serviceSchema({
        description: page.description,
        offers: [
          'Telehealth & GLP-1 Platforms',
          'HRT & Rx Routing Systems',
          'Care Management & Patient Portals',
          'Healthcare Marketplaces',
        ],
        offersName: 'Healthtech Software Development',
        path: page.path,
        serviceType: 'Custom Healthcare Software Development',
      }),
      breadcrumbSchema([
        { name: 'Home', path: SEO_PAGES.home.path },
        { name: 'Industries', path: '/industries' },
        { name: 'HealthTech', path: page.path },
      ]),
      faqSchema(getFaqCategory('healthtech').items),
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
  return <HealthtechPage />;
}
