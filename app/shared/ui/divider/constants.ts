import type { DividerOrientation, DividerTone } from './types';

export const rootClass = 'flex shrink-0';

export const orientationClass: Record<DividerOrientation, string> = {
  horizontal: 'w-full items-center py-2',
  vertical: 'self-stretch justify-center px-3',
};

export const toneClass: Record<DividerTone, string> = {
  subtle: 'border-subtle',
  default: 'border-default',
};

export const lineOrientationClass: Record<DividerOrientation, string> = {
  horizontal: 'h-0 w-full border-t',
  vertical: 'h-full w-0 border-l',
};

export const labelClass = [
  'flex items-center gap-3 text-body-sm text-fg-secondary',
  "before:h-px before:flex-1 before:bg-(color:--border-subtle) before:content-['']",
  "after:h-px after:flex-1 after:bg-(color:--border-subtle) after:content-['']",
].join(' ');
