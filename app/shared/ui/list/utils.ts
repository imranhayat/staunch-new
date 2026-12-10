import { cn } from '@/shared/lib/utils';

import { listBodyClass, rowVariantClass } from './constants';
import type { ListBodyVariant, ListRowVariant } from './types';

export function getListBodyClassName(variant: ListBodyVariant, className?: string) {
  return cn(listBodyClass[variant], className);
}

export function getListRowClassName(variant: ListRowVariant, className?: string) {
  return cn(rowVariantClass[variant], className);
}
