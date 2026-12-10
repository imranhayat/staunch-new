import { cn } from '@/shared/lib/utils';

import { rootClass } from './constants';

export function getFieldClassName(className?: string) {
  return cn(rootClass, className);
}
