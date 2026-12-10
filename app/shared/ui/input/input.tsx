import { useId } from 'react';

import { cn } from '@/shared/lib/utils';

import { InputHelper } from '../input-helper';
import { affixClass, fieldClass } from './constants';
import type { InputProps } from './types';
import {
  focusInputFromContainer,
  getAdornmentClassName,
  getContainerClassName,
  getControlClassName,
  isInvalidValue,
} from './utils';

export function Input({
  className,
  disabled,
  error = false,
  helperIcon,
  helperText,
  id,
  leftIcon,
  prefixText,
  required,
  rightIcon,
  size = 'lg',
  suffixText,
  'aria-describedby': ariaDescribedBy,
  'aria-invalid': ariaInvalid,
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const helperId = `${inputId}-helper`;
  const isInvalid = isInvalidValue(error, ariaInvalid);
  const describedBy =
    [helperText ? helperId : null, ariaDescribedBy].filter(Boolean).join(' ') || undefined;

  return (
    <div className={cn(fieldClass, className)} data-size={size} data-slot="input-field">
      <div
        className={getContainerClassName(size)}
        data-invalid={isInvalid || undefined}
        data-slot="input-container"
        onMouseDown={focusInputFromContainer}
        role="presentation"
      >
        {leftIcon ? (
          <span className={getAdornmentClassName(size, 'start')} data-slot="input-addon">
            {leftIcon}
          </span>
        ) : null}
        {prefixText ? (
          <span className={affixClass} data-slot="input-affix">
            {prefixText}
          </span>
        ) : null}

        <input
          {...props}
          aria-describedby={describedBy}
          aria-invalid={isInvalid || undefined}
          className={getControlClassName(size)}
          data-slot="input"
          disabled={disabled}
          id={inputId}
          required={required}
        />

        {suffixText ? (
          <span className={affixClass} data-slot="input-affix">
            {suffixText}
          </span>
        ) : null}
        {rightIcon ? (
          <span className={getAdornmentClassName(size, 'end')} data-slot="input-addon">
            {rightIcon}
          </span>
        ) : null}
      </div>

      {helperText ? (
        <InputHelper id={helperId} icon={helperIcon} invalid={isInvalid}>
          {helperText}
        </InputHelper>
      ) : null}
    </div>
  );
}
