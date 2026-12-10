import { cn } from '@/shared/lib/utils';

import { colorClass, directionClass, labelClass, weightClass } from './constants';
import type { LabelDirection } from './types';

type LabelState = { bold?: boolean; disabled?: boolean; error?: boolean };

export function getLabelClassName(
  direction: LabelDirection,
  className?: string,
  { bold = false, disabled = false, error = false }: LabelState = {},
) {
  return cn(
    labelClass,
    bold ? weightClass.bold : weightClass.regular,
    disabled ? colorClass.disabled : error ? colorClass.error : colorClass.default,
    directionClass[direction],
    className,
  );
}
