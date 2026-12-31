import { MobileAppPage } from '@/features/landing';
import {
  breadcrumbSchema,
  buildMeta,
  organizationSchema,
  SEO_PAGES,
  serviceSchema,
} from '@/shared/seo';

import type { Route } from './+types/mobile-app';

export function meta({}: Route.MetaArgs) {
  const page = SEO_PAGES.mobileApp;

  return buildMeta(page, {
    jsonLd: [
      organizationSchema,
      serviceSchema({
        description: page.description,
        offers: [
          'Android App Development',
          'iOS App Development',
          'Cross-Platform Mobile Apps',
          'Backend Integrations',
          'App Store Release and Maintenance',
        ],
        offersName: 'Mobile App Development Services',
        path: page.path,
        serviceType: 'Mobile App Development',
      }),
      breadcrumbSchema([
        { name: 'Home', path: SEO_PAGES.home.path },
        { name: 'Services', path: '/services' },
        { name: 'Mobile App Development', path: page.path },
      ]),
    ],
  });
}

export default function MobileApp() {
  return <MobileAppPage />;
}
