import type { HTMLAttributes, ReactNode } from 'react';

export const STAT_ICON_TONES = ['neutral', 'success', 'warning', 'danger', 'brand'] as const;

export type StatIconTone = (typeof STAT_ICON_TONES)[number];

export interface StatIconProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
  tone?: StatIconTone;
}
