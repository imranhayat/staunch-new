import type { ReactNode } from 'react';

import { Tag } from '@/shared/ui/tag';

export interface CaseTagProps {
  /** The highlighted tag (usually the industry) is violet; every other tag is white. */
  active?: boolean;
  children: ReactNode;
  className?: string;
}

/** The one tag chip used on every case study card and case study page. */
export function CaseTag({ active = false, children, className }: CaseTagProps) {
  return (
    <Tag className={className} showDot={false} tone={active ? 'brand' : 'neutral'}>
      {children}
    </Tag>
  );
}
