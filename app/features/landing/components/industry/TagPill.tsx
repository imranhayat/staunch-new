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
        'inline-flex min-h-8 max-w-full items-center rounded-sm px-3 py-1 font-label text-body-base font-medium uppercase',
        className,
      )}
    >
      {children}
    </span>
  );
}
