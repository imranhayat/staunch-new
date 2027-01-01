import { CustomSoftwarePage } from '@/features/landing';
import type { FooterAccentHandle, NavToneHandle } from '@/shared/layout';
import {
  breadcrumbSchema,
  buildMeta,
  organizationSchema,
  SEO_PAGES,
  serviceSchema,
} from '@/shared/seo';

import type { Route } from './+types/custom-software';

export const handle = {
  footerAccent: 'Software',
  navTone: 'on-light',
} satisfies FooterAccentHandle & NavToneHandle;

export function meta({}: Route.MetaArgs) {
  const page = SEO_PAGES.customSoftware;

  return buildMeta(page, {
    jsonLd: [
      organizationSchema,
      serviceSchema({
        description: page.description,
        offers: [
          'Custom Business Software',
          'Workflow Automation',
          'System Integrations',
          'Legacy Software Takeover',
          'Post-Launch Support',
        ],
        offersName: 'Custom Software Development Services',
        path: page.path,
        serviceType: 'Custom Software Development',
      }),
      breadcrumbSchema([
        { name: 'Home', path: SEO_PAGES.home.path },
        { name: 'Services', path: '/services' },
        { name: 'Custom Software Development', path: page.path },
      ]),
    ],
  });
}

export default function CustomSoftware() {
  return <CustomSoftwarePage />;
}
