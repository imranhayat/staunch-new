import type { ReactNode } from 'react';

import { cn } from '@/shared/lib/utils';

export interface CaseTagProps {
  /** The highlighted tag (usually the industry) is violet; every other tag is white. */
  active?: boolean;
  children: ReactNode;
  className?: string;
}

/** The one tag chip used on every case study card and case study page. */
export function CaseTag({ active = false, children, className }: CaseTagProps) {
  return (
    <span
      className={cn(
        'inline-flex min-h-8 max-w-full items-center rounded-sm px-3 py-1 font-display text-body-base font-medium tracking-tight uppercase',
        active ? 'bg-primary text-white' : 'bg-white text-black',
        className,
      )}
    >
      {children}
    </span>
  );
}
