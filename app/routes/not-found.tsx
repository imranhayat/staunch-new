import { data } from 'react-router';

import { SiteNotFoundPage } from '@/features/not-found';
import { buildNoIndexMeta } from '@/shared/seo';
import { SITE_NAME } from '@/shared/site';

import type { Route } from './+types/not-found';

export function loader() {
  return data(null, { status: 404 });
}

export function meta({}: Route.MetaArgs) {
  return buildNoIndexMeta(
    `Page Not Found | ${SITE_NAME}`,
    "The page you're looking for doesn't exist or may have moved.",
  );
}

export default function NotFound() {
  return <SiteNotFoundPage />;
}
