import type { ReactNode } from 'react';

import { cn } from '@/shared/lib/utils';

import { baseClass, dotClass, sizeClass, toneAlias, toneClass } from './constants';
import type { BadgeSize, BadgeTone, BadgeVariant } from './types';

export function resolveTone(
  tone?: BadgeTone,
  variant?: BadgeVariant,
  fallback: BadgeTone = 'neutral',
): BadgeTone {
  return tone ?? (variant ? toneAlias[variant] : fallback);
}

export function getBadgeClassName(tone: BadgeTone, size: BadgeSize, className?: string) {
  return cn(baseClass, sizeClass[size], toneClass[tone], className);
}

export function getDotClassName(tone: BadgeTone, className?: string) {
  return cn(dotClass, toneClass[tone], className);
}

export function getBadgeContent(children: ReactNode) {
  if (typeof children === 'string') {
    return children.trim();
  }

  return children;
}
