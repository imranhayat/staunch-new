import { NotFoundPage } from '@/layouts/not-found';
import { APP_NAME } from '@/shared/ui/brand-logo';

import type { Route } from './+types/not-found';

export function meta({}: Route.MetaArgs) {
  return [
    { title: `Page Not Found | ${APP_NAME}` },
    {
      name: 'description',
      content: "The page you're looking for doesn't exist or may have moved.",
    },
  ];
}

export default function NotFound() {
  return <NotFoundPage />;
}
