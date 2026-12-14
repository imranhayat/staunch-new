import { AiPage, getFaqCategory } from '@/features/landing';
import {
  breadcrumbSchema,
  buildMeta,
  faqSchema,
  organizationSchema,
  SEO_PAGES,
  serviceSchema,
} from '@/shared/seo';

import type { Route } from './+types/ai';

export function meta({}: Route.MetaArgs) {
  const page = SEO_PAGES.ai;

  return buildMeta(page, {
    jsonLd: [
      organizationSchema,
      serviceSchema({
        description: page.description,
        offers: [
          'AI Agents & Automation',
          'Machine Learning Development',
          'Generative AI Solutions',
          'AI Integration & Consulting',
        ],
        offersName: 'AI & ML Services',
        path: page.path,
        serviceType: 'Artificial Intelligence & Machine Learning Development',
      }),
      breadcrumbSchema([
        { name: 'Home', path: SEO_PAGES.home.path },
        { name: 'Services', path: '/services' },
        { name: 'AI Development Services', path: page.path },
      ]),
      faqSchema(getFaqCategory('ai').items),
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

export default function Ai() {
  return <AiPage />;
}
