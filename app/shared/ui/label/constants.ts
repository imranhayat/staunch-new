import type { LabelDirection } from './types';

export const labelClass = 'flex flex-wrap gap-x-1 text-label-base';

/** `bold` is the medium weight the DS label uses; without it the label is regular, as before. */
export const weightClass = { bold: 'font-medium', regular: 'font-regular' } as const;

export const colorClass = {
  default: 'text-fg-default',
  disabled: 'text-fg-muted',
  error: 'text-fg-danger',
} as const;

export const directionClass: Record<LabelDirection, string> = {
  vertical: '',
  horizontal:
    'flex-nowrap items-center justify-between gap-2 [&>[data-slot=label-description]]:basis-auto',
};

export const requiredClass = 'text-fg-danger';

export const requiredDisabledClass = 'text-fg-muted';

export const optionalClass = 'ms-1 text-body-sm font-regular text-fg-secondary';

export const hintIconClass = 'inline-flex size-icon-sm shrink-0 items-center text-fg-secondary';

export const descriptionClass = 'basis-full text-body-sm font-regular text-fg-secondary';

export const descriptionDisabledClass = 'text-fg-muted';
