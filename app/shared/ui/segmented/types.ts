import type { HTMLAttributes, ReactNode } from 'react';

/** @deprecated static preview of a state; render a real segment instead */
export type SegmentedItemInteraction = 'default' | 'hover' | 'active';

export type SegmentedSize = 'sm' | 'default' | 'lg';

export interface SegmentedItemProps {
  /** Not part of the DS segment; kept for existing callers (the CRUD toolbar counts). */
  badge?: ReactNode;
  /** Icon-only segments (`iconOnly` on the group) leave this empty and set `aria-label`. */
  children?: ReactNode;
  className?: string;
  disabled?: boolean;
  /** @deprecated static preview of a state; render a real segment instead */
  interaction?: SegmentedItemInteraction;
  leftIcon?: ReactNode;
  value?: string;
  'aria-label'?: string;
}

export interface SegmentedProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'defaultValue' | 'onChange'
> {
  /** Full width, equal segments. */
  block?: boolean;
  children: ReactNode;
  defaultValue?: string;
  /** Icon-only, square segments. Every item needs `aria-label`. */
  iconOnly?: boolean;
  name?: string;
  onValueChange?: (value: string) => void;
  /** One tab stop (the selected segment) with arrow-key movement. Turn off only to give every segment its own tab stop. */
  roving?: boolean;
  size?: SegmentedSize;
  value?: string;
}
