import { cn } from '@/shared/lib/utils';

import { tabRowClass, tabRowFilterGroupClass, tabRowFiltersClass } from './constants';

export function getTabRowClassName(className?: string) {
  return cn(tabRowClass, className);
}

export function getTabRowFiltersClassName(className?: string) {
  return cn(tabRowFiltersClass, className);
}

export function getTabRowFilterGroupClassName(className?: string) {
  return cn(tabRowFilterGroupClass, className);
}
