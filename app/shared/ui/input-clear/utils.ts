import { cn } from '@/shared/lib/utils';

import { clearClass } from './constants';

export function getInputClearClassName(className?: string) {
  return cn(clearClass, className);
}
