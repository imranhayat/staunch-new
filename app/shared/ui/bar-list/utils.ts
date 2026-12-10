import { cn } from '@/shared/lib/utils';

import { barListClass, barRowClass } from './constants';

export function getBarListClassName(className?: string) {
  return cn(barListClass, className);
}

export function getBarRowClassName(className?: string) {
  return cn(barRowClass, className);
}

export function getBarFillStyle(percent: number) {
  return { width: `${percent}%` };
}
