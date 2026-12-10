import type { HTMLAttributes, ReactNode } from 'react';

export const BANNER_VARIANTS = [
  'info',
  'brand',
  'success',
  'warning',
  'danger',
  'neutral',
  'primary',
  'error',
] as const;

export type BannerVariant =
  | 'info'
  | 'brand'
  | 'success'
  | 'warning'
  | 'danger'
  | 'neutral'
  | 'primary'
  /** @deprecated use "danger" */
  | 'error';

export type BannerTone = Exclude<BannerVariant, 'error'>;

export interface BannerProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Text becomes a small link button; any node is rendered as given. */
  action?: ReactNode;
  description?: ReactNode;
  /** Replaces the tone icon; `null` hides it. */
  icon?: ReactNode | null;
  onAction?: () => void;
  onClose?: () => void;
  title: ReactNode;
  variant?: BannerVariant;
}
