import { cn } from '@/shared/lib/utils';
import { InfoIcon } from '@/shared/ui/icons';

import {
  descriptionClass,
  descriptionDisabledClass,
  hintIconClass,
  optionalClass,
  requiredClass,
  requiredDisabledClass,
} from './constants';
import type { LabelProps } from './types';
import { getLabelClassName } from './utils';

export function Label({
  as = 'label',
  bold = false,
  children,
  className,
  description,
  direction = 'vertical',
  disabled = false,
  error = false,
  hint = false,
  hintIcon,
  htmlFor,
  optional = false,
  required,
  ...props
}: LabelProps) {
  const Comp = as as 'label';
  const resolvedHint = hintIcon ?? (hint ? <InfoIcon className="size-full" /> : null);

  return (
    <Comp
      className={getLabelClassName(direction, className, { bold, disabled, error })}
      data-invalid={error || undefined}
      data-slot="label"
      htmlFor={as === 'label' ? htmlFor : undefined}
      {...props}
    >
      {children}
      {required ? (
        <span className={disabled ? requiredDisabledClass : requiredClass}>*</span>
      ) : null}
      {optional && !required ? <span className={optionalClass}>(optional)</span> : null}
      {resolvedHint ? <span className={hintIconClass}>{resolvedHint}</span> : null}
      {description ? (
        <span
          className={cn(descriptionClass, disabled && descriptionDisabledClass)}
          data-slot="label-description"
        >
          {description}
        </span>
      ) : null}
    </Comp>
  );
}
