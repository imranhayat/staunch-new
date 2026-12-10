import type { ReactNode } from 'react';

export const TAB_COUNT_VARIANTS = ['underline', 'pill'] as const;

export type TabCountVariant = (typeof TAB_COUNT_VARIANTS)[number];

export interface TabCountProps {
  children: ReactNode;
  variant: TabCountVariant;
}
