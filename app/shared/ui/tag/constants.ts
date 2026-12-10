import type { TagSize, TagTone, TagVariant } from './types';

export const statusClass = [
  'box-border inline-flex w-fit shrink-0 items-center justify-center gap-1 rounded-tag select-none',
  'font-body text-label-sm font-medium whitespace-nowrap',
  '[&_svg]:size-icon-xs',
].join(' ');

export const sizeClass: Record<TagSize, string> = {
  sm: 'h-5.5 px-2',
  lg: 'h-6 px-3',
};

export const labelClass = 'inline-flex items-center justify-center';

export const descriptorClass =
  'inline-flex w-fit shrink-0 items-center h-6 px-2 rounded-full select-none bg-bg-muted text-fg-secondary text-label-sm font-medium';

export const toneClass: Record<TagTone, string> = {
  neutral: 'bg-bg-neutral-subtle text-fg-secondary dark:text-fg-default',
  success: 'bg-bg-success-subtle text-fg-success',
  warning: 'bg-bg-warning-subtle text-fg-warning',
  danger: 'bg-bg-danger-subtle text-fg-danger',
  info: 'bg-bg-info-subtle text-fg-info',
  brand: 'bg-[color-mix(in_srgb,var(--fg-accent)_12%,var(--bg-surface))] text-fg-accent',
};

export const dotClass = 'size-1.5 shrink-0 rounded-full bg-current';

export const listClass = 'flex flex-wrap gap-1';

export const toneAlias: Record<TagVariant, TagTone> = {
  default: 'neutral',
  success: 'success',
  error: 'danger',
  warning: 'warning',
  info: 'info',
  custom: 'brand',
};
