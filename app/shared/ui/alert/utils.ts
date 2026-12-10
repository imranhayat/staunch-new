import { isValidElement, type ReactElement, type ReactNode } from 'react';

import { cn } from '@/shared/lib/utils';

import { rootClass, toneClass } from './constants';
import type { AlertTone, AlertVariant } from './types';

export function resolveTone(variant: AlertVariant): AlertTone {
  return variant === 'error' ? 'danger' : variant;
}

export function getRootClassName(tone: AlertTone, className?: string) {
  return cn(rootClass, toneClass[tone], className);
}

export function isElementOfType<P>(
  child: ReactNode,
  component: (props: P) => ReactNode,
): child is ReactElement<P> {
  return isValidElement(child) && child.type === component;
}
