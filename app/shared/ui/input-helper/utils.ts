import { cn } from '@/shared/lib/utils';

import { errorClass, helperClass, hintClass } from './constants';

export function getInputHelperClassName(invalid: boolean) {
  return cn(helperClass, invalid ? errorClass : hintClass);
}
