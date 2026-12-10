import { DesignSystemPage } from '@/features/design-system';
import { APP_NAME } from '@/shared/ui/brand-logo';

import type { Route } from './+types/design-system';

export function meta({}: Route.MetaArgs) {
  return [
    { title: `Design System | ${APP_NAME}` },
    {
      name: 'description',
      content: `${APP_NAME} design system`,
    },
  ];
}

export default function DesignSystem() {
  return <DesignSystemPage />;
}
