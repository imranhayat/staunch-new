import { cn } from '@/shared/lib/utils';

import {
  compactStateClass,
  dotClass,
  sizeClass,
  stateClass,
  statusDotsClass,
  wrapClass,
} from './constants';
import type { StatusDotSize, StatusDotState } from './types';

export function getStatusDotsClassName({
  className,
  size,
  wrap,
}: {
  className?: string;
  size: StatusDotSize;
  wrap: boolean;
}) {
  return cn(statusDotsClass, sizeClass[size], wrap && wrapClass, className);
}

export function getStatusDotClassName(state: StatusDotState, size: StatusDotSize) {
  return cn(dotClass, (size === 'lg' ? stateClass : compactStateClass)[state]);
}
