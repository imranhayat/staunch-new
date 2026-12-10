import { cn } from '@/shared/lib/utils';

import { arcClass, CIRCLE_SIZE, CIRCLE_STROKE_WIDTH, circleToneClass } from './constants';
import type { ProgressCircleTone } from './types';

export const CIRCLE_RADIUS = (CIRCLE_SIZE - CIRCLE_STROKE_WIDTH) / 2;

export const CIRCLE_CIRCUMFERENCE = 2 * Math.PI * CIRCLE_RADIUS;

export function getArcOffset(percent: number) {
  return CIRCLE_CIRCUMFERENCE - (percent / 100) * CIRCLE_CIRCUMFERENCE;
}

export function getArcClassName(tone: ProgressCircleTone) {
  return cn(circleToneClass[tone], arcClass);
}
