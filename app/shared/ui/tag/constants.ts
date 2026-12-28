import type { TagSize, TagTone, TagVariant } from './types';

export const statusClass = [
  'box-border inline-flex w-fit max-w-full items-center justify-center gap-1.5 rounded-sm select-none',
  'font-display text-body-sm leading-tight font-medium uppercase sm:text-body-base',
  '[&_svg]:size-icon-xs',
].join(' ');

/** Both sizes share one box (min 28, 32 from sm); the prop stays so existing callers compile. */
const tagBoxClass = 'min-h-7 px-1.5 py-1 sm:min-h-8 sm:px-3';

export const sizeClass: Record<TagSize, string> = {
  sm: tagBoxClass,
  lg: tagBoxClass,
};

export const labelClass = 'inline-flex items-center justify-center';

const neutralToneClass = 'bg-white text-black inset-ring-1 inset-ring-black-a14';

export const descriptorClass = [
  'inline-flex w-fit max-w-full items-center rounded-sm select-none',
  'font-display text-body-sm leading-tight font-medium uppercase sm:text-body-base',
  tagBoxClass,
  neutralToneClass,
].join(' ');

export const toneClass: Record<TagTone, string> = {
  neutral: neutralToneClass,
  success: 'bg-bg-success-subtle text-fg-success',
  warning: 'bg-bg-warning-subtle text-fg-warning',
  danger: 'bg-bg-danger-subtle text-fg-danger',
  info: 'bg-bg-info-subtle text-fg-info',
  brand: 'bg-primary text-white',
};

export const dotClass = 'size-1.5 shrink-0 rounded-full bg-current';

export const listClass = 'flex flex-wrap gap-2';

export const toneAlias: Record<TagVariant, TagTone> = {
  default: 'neutral',
  success: 'success',
  error: 'danger',
  warning: 'warning',
  info: 'info',
  custom: 'brand',
};
