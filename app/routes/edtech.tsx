import { EdtechPage, getFaqCategory } from '@/features/landing';
import {
  breadcrumbSchema,
  buildMeta,
  faqSchema,
  organizationSchema,
  SEO_PAGES,
  serviceSchema,
} from '@/shared/seo';

import type { Route } from './+types/edtech';

export function meta({}: Route.MetaArgs) {
  const page = SEO_PAGES.edtech;

  return buildMeta(page, {
    jsonLd: [
      organizationSchema,
      serviceSchema({
        description: page.description,
        offers: [
          'Mentorship & Academic Guidance Platforms',
          'Personalized & AI-Powered Learning',
          'Test Preparation & Assessment Platforms',
          'Learning Management Platforms',
          'Education CRM & Engagement Platforms',
          'Educational Mobile Apps',
        ],
        offersName: 'Education Software Development',
        path: page.path,
        serviceType: 'Custom EdTech Software Development',
      }),
      breadcrumbSchema([
        { name: 'Home', path: SEO_PAGES.home.path },
        { name: 'Industries', path: '/industries' },
        { name: 'EdTech', path: page.path },
      ]),
      faqSchema(getFaqCategory('edtech').items),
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

export default function Edtech() {
  return <EdtechPage />;
}
