import { useLocation } from 'react-router';

import { cn } from '@/shared/lib/utils';

import { PAGE_ENTER_CLASS } from './constants';
import type { PageEnterProps } from './types';

/**
 * The one entrance for a screen type. Layouts (`AuthFrame`, `AppChrome`) wrap their outlet in it; pages never do.
 * It is keyed by pathname, so it replays on every route change and not when only the query string changes.
 */
export function PageEnter({ children, className, variant }: PageEnterProps) {
  const { pathname } = useLocation();

  return (
    <div
      className={cn(PAGE_ENTER_CLASS[variant], className)}
      data-page-enter={variant}
      key={pathname}
    >
      {children}
    </div>
  );
}
