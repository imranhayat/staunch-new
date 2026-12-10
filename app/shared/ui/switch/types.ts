import type { InputHTMLAttributes, ReactNode } from 'react';

export type SwitchCheck = 'off' | 'on';

export type SwitchPlacement = 'left' | 'right';

export type SwitchInteraction = 'default' | 'hover' | 'pressed';

export interface SwitchProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'size' | 'type' | 'checked' | 'defaultChecked' | 'role'
> {
  bold?: boolean;
  checked?: boolean;
  defaultChecked?: boolean;
  /** Control only, for use inside an item that is already interactive. */
  embedded?: boolean;
  /** Help text under the label. */
  description?: ReactNode;
  helperIcon?: ReactNode | null;
  helperText?: ReactNode;
  hint?: boolean;
  /** Keeps the label for screen readers only (a settings row that shows its own text). */
  hideLabel?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  optional?: boolean;
  placement?: SwitchPlacement;
}
