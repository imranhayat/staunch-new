import type { InputHTMLAttributes, ReactNode } from 'react';

export type InputSize = 'sm' | 'md' | 'lg' | 'xl';

export type InputAdornmentAlign = 'start' | 'end';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  error?: boolean;
  /** Icon before the helper text. Default: info icon (alert icon on error); `null` hides it. */
  helperIcon?: ReactNode | null;
  /** Hint under the control; shown as the error message (with its icon) when `error` is set. */
  helperText?: ReactNode;
  leftIcon?: ReactNode;
  /** Text before the value, such as `https://`. */
  prefixText?: ReactNode;
  rightIcon?: ReactNode;
  size?: InputSize;
  /** Text after the value, such as `.com`. */
  suffixText?: ReactNode;
}
