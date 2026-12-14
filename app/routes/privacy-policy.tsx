import { PrivacyPolicyPage } from '@/features/legal';
import { buildMeta, SEO_PAGES } from '@/shared/seo';

import type { Route } from './+types/privacy-policy';

export function meta({}: Route.MetaArgs) {
  return buildMeta(SEO_PAGES.privacy);
}

export default function PrivacyPolicy() {
  return <PrivacyPolicyPage />;
}
