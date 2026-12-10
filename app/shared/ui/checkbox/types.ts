import type { InputHTMLAttributes, ReactNode } from 'react';

export type CheckboxChecked = boolean | 'indeterminate';

export type CheckboxPlacement = 'left' | 'right';

export type CheckboxCheck = 'off' | 'checked' | 'indeterminate';

export type CheckboxInteraction = 'default' | 'hover' | 'pressed';

export interface CheckboxProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'size' | 'type' | 'checked' | 'defaultChecked'
> {
  bold?: boolean;
  checked?: CheckboxChecked;
  defaultChecked?: boolean;
  /** Control only, for use inside an item that is already interactive (a menu row, a table cell). */
  embedded?: boolean;
  /** Leading icon of a choice row (see ChoiceCard). */
  icon?: ReactNode;
  /** Help text under the label (`check-desc`). */
  description?: ReactNode;
  error?: boolean;
  helperIcon?: ReactNode | null;
  helperText?: ReactNode;
  hint?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  optional?: boolean;
  placement?: CheckboxPlacement;
}
