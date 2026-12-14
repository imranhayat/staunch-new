import { DesignSystemPage } from '@/features/design-system';
import { buildNoIndexMeta } from '@/shared/seo';
import { APP_NAME } from '@/shared/ui/brand-logo';

import type { Route } from './+types/design-system';

export function meta({}: Route.MetaArgs) {
  return buildNoIndexMeta(`Design System | ${APP_NAME}`, `${APP_NAME} design system`);
}

export default function DesignSystem() {
  return <DesignSystemPage />;
}
