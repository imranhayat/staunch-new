import { WebAppPage } from '@/features/landing';
import {
  breadcrumbSchema,
  buildMeta,
  organizationSchema,
  SEO_PAGES,
  serviceSchema,
} from '@/shared/seo';

import type { Route } from './+types/web-app';

export function meta({}: Route.MetaArgs) {
  const page = SEO_PAGES.webApp;

  return buildMeta(page, {
    jsonLd: [
      organizationSchema,
      serviceSchema({
        description: page.description,
        offers: [
          'MVP Development',
          'Custom Web Platforms',
          'UI/UX Design',
          'Quality Assurance and Testing',
          'Post-Production Support',
        ],
        offersName: 'Web App Development Services',
        path: page.path,
        serviceType: 'Web App Development',
      }),
      breadcrumbSchema([
        { name: 'Home', path: SEO_PAGES.home.path },
        { name: 'Services', path: '/services' },
        { name: 'Web App Development', path: page.path },
      ]),
    ],
  });
}

export default function WebApp() {
  return <WebAppPage />;
}
