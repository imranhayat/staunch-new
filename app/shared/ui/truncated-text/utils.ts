import { cn } from '@/shared/lib/utils';

import { textClass } from './constants';

export function getTextClassName(className?: string) {
  return cn(textClass, className);
}

export function isOverflowing(element: HTMLElement) {
  return element.scrollWidth > element.clientWidth;
}
