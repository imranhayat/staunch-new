import { cn } from '@/shared/lib/utils';

import { keyValueClass } from './constants';

export function getKeyValueListClassName(className?: string) {
  return cn(keyValueClass, className);
}
