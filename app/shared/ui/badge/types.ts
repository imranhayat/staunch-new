import type { HTMLAttributes, ReactNode } from 'react';

export type BadgeTone = 'neutral' | 'brand' | 'success' | 'warning' | 'danger' | 'info';

/**
 * Tone names plus the pre-Design-System names. `primary` and `primary-light` render brand, `rosy` renders
 * neutral, `error` and `error-light` render danger, `info-light` renders info.
 */
export type BadgeVariant =
  BadgeTone | 'primary' | 'primary-light' | 'rosy' | 'info-light' | 'error' | 'error-light';

export type BadgeSize = 'sm' | 'md';

export type BadgeAppearance = 'filled' | 'outline';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** Filled is the default; outline adds a 1px edge in the tone's own colour. */
  appearance?: BadgeAppearance;
  children?: ReactNode;
  /** Draws a 6px dot of the tone's text colour before the label. */
  leadingDot?: boolean;
  /** Renders a 12px dot instead of a label; `error` unless `variant` or `tone` is given. */
  dot?: boolean;
  /** sm is 20 high, md is 24. */
  size?: BadgeSize;
  tone?: BadgeTone;
  /** Same as `tone`, plus the pre-Design-System names. */
  variant?: BadgeVariant;
}
