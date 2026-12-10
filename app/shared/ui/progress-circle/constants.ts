import type { ProgressCircleTone } from './types';

export const CIRCLE_SIZE = 24;

export const CIRCLE_STROKE_WIDTH = 3;

export const circleClass = 'relative size-6 shrink-0';

export const trackClass = 'stroke-bg-muted';

export const arcClass = '-rotate-90 transition-[stroke-dashoffset] duration-200';

export const circleToneClass: Record<ProgressCircleTone, string> = {
  default: 'stroke-bg-primary',
  success: 'stroke-bg-success',
  danger: 'stroke-bg-danger',
  importing: 'stroke-fg-accent',
};
