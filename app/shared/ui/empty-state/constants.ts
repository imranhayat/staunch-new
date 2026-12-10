import type { TypographyVariant } from '@/shared/ui/Typography';

import type { EmptyStateSize } from './types';

export const rootClass: Record<EmptyStateSize, string> = {
  md: 'flex w-full flex-col items-center justify-center gap-4',
  lg: ['flex min-h-0 w-full flex-1 flex-col items-center justify-center', 'px-6 py-12'].join(' '),
};

export const frameClass: Record<EmptyStateSize, string> = {
  md: 'contents',
  lg: 'flex w-full max-w-105 flex-col items-center gap-2',
};

export const iconClass: Record<EmptyStateSize, string> = {
  md: [
    'flex size-control-lg shrink-0 items-center justify-center overflow-clip rounded-full bg-bg-muted text-fg-secondary',
    '[&_img]:block [&_img]:size-icon-lg [&_svg]:block [&_svg]:size-icon-lg',
  ].join(' '),
  lg: [
    'flex size-45 shrink-0 items-center justify-center overflow-clip text-fg-accent',
    '[&_img]:block [&_img]:size-45 [&_svg]:block [&_svg]:size-45',
  ].join(' '),
};

/** Design file: buttons in an empty state are 40px (`--size-control-md`) whatever size the caller passed. */
export const bodyClass =
  'flex w-full flex-col items-center gap-6 [&_[data-slot=button]]:[--_h:var(--size-control-md)]';

export const descriptionClass = 'text-fg-tertiary';

/** Design file: the dashed card is white with a light violet edge and 96/24 padding. */
export const borderedClass =
  'rounded-xl border border-dashed border-primary-hover bg-bg-surface px-6 py-24';

export const textClass: Record<EmptyStateSize, string> = {
  md: 'flex w-full flex-col text-center',
  lg: 'flex w-full flex-col gap-1 text-center',
};

export const titleVariant: Record<EmptyStateSize, TypographyVariant> = {
  md: 'heading-sm',
  lg: 'heading-sm',
};
