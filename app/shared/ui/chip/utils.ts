import { cn } from '@/shared/lib/utils';

import type { BadgeVariant } from '../badge/types';
import {
  baseClass,
  choiceClass,
  interactiveClass,
  previewHoverClass,
  previewUnselectedHoverClass,
  sizeClass,
} from './constants';
import type { ChipInteraction, ChipSize, ChipVariant } from './types';

export function isChipSelected(
  selected: boolean | undefined,
  interaction: ChipInteraction | undefined,
) {
  if (interaction !== undefined) {
    return interaction === 'selected';
  }

  return Boolean(selected);
}

export function getCountBadgeVariant({
  interaction,
  selected,
  variant,
}: {
  interaction?: ChipInteraction;
  selected: boolean;
  variant: ChipVariant;
}): BadgeVariant {
  if (selected) {
    return 'primary';
  }

  if (variant === 'input' && interaction !== 'hover') {
    return 'primary';
  }

  return 'neutral';
}

export function resolveSize(size: ChipSize) {
  return size === 'sm' ? 'sm' : 'md';
}

export function resolveVariant(variant: ChipVariant) {
  return variant === 'choice' ? 'choice' : 'default';
}

export function getChipClassName({
  className,
  interactive,
  interaction,
  selected,
  size,
  variant,
}: {
  className?: string;
  interactive: boolean;
  interaction?: ChipInteraction;
  selected: boolean;
  size: ChipSize;
  variant: ChipVariant;
}) {
  const hover = interaction === 'hover';

  return cn(
    baseClass,
    sizeClass[size],
    interactive && interactiveClass,
    resolveVariant(variant) === 'choice' && choiceClass,
    hover && previewHoverClass,
    hover && !selected && previewUnselectedHoverClass,
    interaction !== undefined && 'pointer-events-none',
    className,
  );
}
