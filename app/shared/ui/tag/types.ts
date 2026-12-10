import type { HTMLAttributes, ReactNode } from 'react';

export const TAG_SIZES = ['sm', 'lg'] as const;

export const TAG_VARIANTS = ['default', 'success', 'error', 'warning', 'info', 'custom'] as const;

export const TAG_TONES = ['neutral', 'success', 'warning', 'danger', 'info', 'brand'] as const;

export type TagSize = (typeof TAG_SIZES)[number];

export type TagVariant = (typeof TAG_VARIANTS)[number];

export type TagTone = (typeof TAG_TONES)[number];

export type TagKind = 'status' | 'descriptor';

export interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
  /** `status` is the soft workflow pill (DS `tag-status`); `descriptor` is the grey pill for specialties and services (DS `tag`). */
  kind?: TagKind;
  /** Dot before the label, on by default. */
  showDot?: boolean;
  /** `sm` is 22 high (the design status tag), `lg` is 24. */
  size?: TagSize;
  tone?: TagTone;
  /** Same as `tone` (default is neutral, error is danger, custom is brand). */
  variant?: TagVariant;
}

export type TagListProps = HTMLAttributes<HTMLDivElement>;
