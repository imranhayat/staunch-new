import type { ReactNode } from 'react';

import { cn } from '@/shared/lib/utils';

interface TagPillProps {
  children: ReactNode;
  className?: string;
}

export function TagPill({ children, className }: TagPillProps) {
  return (
    <span
      className={cn(
        'inline-flex h-8 items-center rounded-site-tag px-3 font-site-mono text-site-label-sm font-medium whitespace-nowrap uppercase',
        className,
      )}
    >
      {children}
    </span>
  );
}
