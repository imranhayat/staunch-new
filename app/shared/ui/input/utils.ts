import type { MouseEvent } from 'react';

import { cn } from '@/shared/lib/utils';

import { addonClass, containerClass, containerSizeClass, controlClass } from './constants';
import type { InputAdornmentAlign, InputProps, InputSize } from './types';

export function resolveSize(size: InputSize): 'sm' | 'md' | 'lg' {
  return size === 'xl' ? 'lg' : size;
}

export function getContainerClassName(size: InputSize, className?: string) {
  return cn(containerClass, containerSizeClass[size], className);
}

export function getControlClassName(_size?: InputSize, className?: string) {
  return cn(controlClass, className);
}

// The container's padding now places the addon, so alignment no longer changes its classes.
export function getAdornmentClassName(_size?: InputSize, _align?: InputAdornmentAlign) {
  return addonClass;
}

export function isInvalidValue(error: boolean, ariaInvalid: InputProps['aria-invalid']) {
  return error || ariaInvalid === true || ariaInvalid === 'true';
}

export function focusInputFromContainer(event: MouseEvent<HTMLDivElement>) {
  if ((event.target as HTMLElement).closest('input, button')) {
    return;
  }

  event.preventDefault();
  event.currentTarget.querySelector('input')?.focus();
}
