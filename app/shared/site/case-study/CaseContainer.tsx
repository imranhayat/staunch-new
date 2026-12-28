import type { ElementType, ReactNode } from 'react';

import { cn } from '@/shared/lib/utils';

export type CaseContainerProps = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  /** A narrower reading column, centred between the page margins. */
  narrow?: boolean;
};

// The cap is the content width plus the page margin on each side, so the content's edge sits on the margin.
const WIDTH = {
  full: 'max-w-[calc(var(--container-content)+var(--page-gutter)*2)]',
  narrow: 'max-w-[calc(--spacing(283)+var(--page-gutter)*2)]',
} as const;

/** Centered content column shared by every case study section: the page margin on both sides, content fills between. */
export function CaseContainer({
  as: Tag = 'div',
  children,
  className,
  narrow = false,
}: CaseContainerProps) {
  return (
    <Tag
      className={cn(
        'mx-auto w-full px-(--page-gutter)',
        WIDTH[narrow ? 'narrow' : 'full'],
        className,
      )}
    >
      {children}
    </Tag>
  );
}
