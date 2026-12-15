import type { ElementType, ReactNode } from 'react';

import { cn } from '@/shared/lib/utils';

export type CaseContainerProps = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  /** Maximum content width in px. */
  width?: 1130 | 1360 | 1384;
};

const WIDTH = {
  1130: 'max-w-283 px-5',
  1360: 'max-w-340 px-[clamp(--spacing(5),4.4vw,--spacing(16))]',
  1384: 'max-w-346 px-5',
} as const;

/** Centered content column shared by every case study section. */
export function CaseContainer({
  as: Tag = 'div',
  children,
  className,
  width = 1360,
}: CaseContainerProps) {
  return <Tag className={cn('mx-auto w-full', WIDTH[width], className)}>{children}</Tag>;
}
