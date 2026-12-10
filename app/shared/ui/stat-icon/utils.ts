import { cn } from '@/shared/lib/utils';

import { statIconClass, statIconToneClass } from './constants';
import type { StatIconTone } from './types';

export function getStatIconClassName(tone: StatIconTone, className?: string) {
  return cn(statIconClass, statIconToneClass[tone], className);
}
