import { cn } from '@/shared/lib/utils';

import { descriptorClass, sizeClass, statusClass, toneAlias, toneClass } from './constants';
import type { TagKind, TagSize, TagTone, TagVariant } from './types';

export function resolveTone(tone?: TagTone, variant?: TagVariant): TagTone {
  return tone ?? (variant ? toneAlias[variant] : 'neutral');
}

export function getTagClassName({
  className,
  kind,
  size,
  tone,
}: {
  className?: string;
  kind: TagKind;
  size: TagSize;
  tone: TagTone;
}) {
  return kind === 'descriptor'
    ? cn(descriptorClass, className)
    : cn(statusClass, sizeClass[size], toneClass[tone], className);
}
