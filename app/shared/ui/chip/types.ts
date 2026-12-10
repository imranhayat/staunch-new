import type { ButtonHTMLAttributes, MouseEvent, ReactNode } from 'react';

export const CHIP_SIZES = ['sm', 'md', 'lg'] as const;

/** `sm` is 28px, `md` is 32px. `lg` is a deprecated alias of `md`. */
export type ChipSize = (typeof CHIP_SIZES)[number];

export const CHIP_VARIANTS = ['default', 'choice', 'input'] as const;

/** `choice` is the form variant. `input` is a deprecated alias of `default`. */
export type ChipVariant = (typeof CHIP_VARIANTS)[number];

export const CHIP_INTERACTIONS = ['default', 'hover', 'selected'] as const;

export type ChipInteraction = (typeof CHIP_INTERACTIONS)[number];

export const CHIP_COUNT_TONES = ['success', 'warning', 'danger'] as const;

export type ChipCountTone = (typeof CHIP_COUNT_TONES)[number];

export interface ChipProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  children: ReactNode;
  count?: ReactNode;
  /** Status tint of the count on an unselected chip. */
  countTone?: ChipCountTone;
  /** Renders a static preview of a state (design-system page). */
  interaction?: ChipInteraction;
  leftAdornment?: ReactNode;
  onRemove?: (event: MouseEvent<HTMLButtonElement>) => void;
  removeLabel?: string;
  rightIcon?: ReactNode;
  selected?: boolean;
  size?: ChipSize;
  variant?: ChipVariant;
}
