import type { HTMLAttributes, InputHTMLAttributes, ReactNode } from 'react';

export type RadioCheck = 'off' | 'on';

export type RadioPlacement = 'left' | 'right';

export type RadioInteraction = 'default' | 'hover' | 'pressed' | 'focus';

export interface RadioProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'size' | 'type' | 'checked' | 'defaultChecked'
> {
  bold?: boolean;
  checked?: boolean;
  defaultChecked?: boolean;
  /** Control only, for use inside an item that is already interactive (a menu row). */
  embedded?: boolean;
  /** Leading icon of a choice row (see ChoiceCard). */
  icon?: ReactNode;
  /** Help text under the label (`check-desc`). */
  description?: ReactNode;
  error?: boolean;
  helperIcon?: ReactNode | null;
  helperText?: ReactNode;
  hint?: boolean;
  /** Force a state visually (design-system specimens); real interaction still works. */
  previewState?: Exclude<RadioInteraction, 'default'>;
  onCheckedChange?: (checked: boolean) => void;
  optional?: boolean;
  placement?: RadioPlacement;
}

export interface RadioGroupProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'onChange' | 'defaultValue'
> {
  defaultValue?: string;
  disabled?: boolean;
  name?: string;
  orientation?: 'horizontal' | 'vertical';
  onValueChange?: (value: string) => void;
  value?: string;
}
