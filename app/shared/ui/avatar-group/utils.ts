import { cn } from '@/shared/lib/utils';

import { groupClass } from './constants';

export function getAvatarGroupClassName(className?: string) {
  return cn(groupClass, className);
}
