export {
  CIRCLE_SIZE,
  CIRCLE_STROKE_WIDTH,
  circleClass,
  circleToneClass,
} from '@/shared/ui/progress-circle/constants';

import type { ProgressDirection, ProgressSize, ProgressTone, ProgressType } from './types';

export const DEFAULT_MIN = 0;

export const DEFAULT_MAX = 100;

export const rootTypeClass: Record<ProgressType, string> = {
  linear: 'flex w-full gap-2',
  circular: 'flex w-full items-center gap-2',
};

export const rootDirectionClass: Record<ProgressDirection, string> = {
  horizontal: 'items-center',
  vertical: 'flex-col items-stretch justify-center',
};

export const trackClass =
  '[--_h:--spacing(2)] relative h-(--_h) min-w-0 overflow-hidden rounded-sm bg-bg-muted';

export const trackSizeClass: Record<ProgressSize, string> = {
  md: '',
  sm: '[--_h:--spacing(1)]',
};

export const trackLinearClass: Record<ProgressDirection, string> = {
  horizontal: 'min-w-0 flex-1',
  vertical: 'w-full shrink-0',
};

export const barClass = [
  '[--_value:0%] h-full w-(--_value) rounded-[inherit] bg-bg-primary',
  'transition-[width] duration-slow ease-standard',
].join(' ');

export const barToneClass: Record<ProgressTone, string> = {
  default: '',
  success: 'bg-bg-success',
  danger: 'bg-bg-danger',
  /** Design file import progress: accent fill with a lighter lead-in (`.imx-prog`; the moving shine is not ported). */
  importing:
    'bg-fg-accent [background-image:linear-gradient(90deg,color-mix(in_srgb,var(--fg-accent)_70%,var(--fg-on-primary)),var(--fg-accent))]',
};

export const barIndeterminateClass = [
  '[--_slide:1400ms] w-[40%]',
  String.raw`animate-[\_slide_var(--_slide)_var(--ease-standard)_infinite]`,
].join(' ');
