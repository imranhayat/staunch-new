import type { StatusDotSize, StatusDotState } from './types';

export const statusDotsClass = 'items-center';

export const wrapClass = 'flex-wrap';

export const sizeClass: Record<StatusDotSize, string> = {
  xs: 'inline-flex gap-1 [&>[data-slot=status-dot]]:size-2',
  sm: 'inline-flex gap-1 [&>[data-slot=status-dot]]:size-2.5',
  md: 'inline-flex gap-1 [&>[data-slot=status-dot]]:size-3',
  lg: 'flex gap-2 [&>[data-slot=status-dot]]:size-4',
};

export const dotClass = 'block shrink-0 rounded-full';

/** The 16 strip fills with the solid status tokens. */
export const stateClass: Record<StatusDotState, string> = {
  attended: 'bg-bg-success',
  missed: 'bg-bg-danger',
  upcoming: 'bg-bg-primary',
  empty: 'bg-(--border-default)',
};

/** The compact strips (table cells) use the text-strength tokens, as the design does. */
export const compactStateClass: Record<StatusDotState, string> = {
  ...stateClass,
  attended: 'bg-fg-success',
  missed: 'bg-fg-danger',
};
