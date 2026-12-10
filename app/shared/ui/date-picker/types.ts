import type { ReactNode } from 'react';

import type { DateRangeValue } from '@/shared/ui/calendar';
import type { InputSize } from '@/shared/ui/input';

export const DATE_PICKER_MODES = ['single', 'range'] as const;

export type DatePickerMode = (typeof DATE_PICKER_MODES)[number];

export const DATE_PICKER_MONTHS = [1, 2] as const;

export type DatePickerMonths = (typeof DATE_PICKER_MONTHS)[number];

export type { DateRangeValue };

type DatePickerSharedProps = {
  className?: string;
  /** Shows a clear button once a date is set. Defaults to true. */
  clearable?: boolean;
  defaultMonth?: Date;
  /** The day that holds the tab stop, when the caller controls it. */
  focusedDate?: Date;
  /** The month shown. Pair with `onMonthChange` to control it. */
  month?: Date;
  onMonthChange?: (month: Date) => void;
  defaultOpen?: boolean;
  disabled?: boolean;
  error?: boolean;
  /** Adds the Clear and Today buttons under the grid. */
  footer?: boolean;
  helperText?: ReactNode;
  id?: string;
  maxDate?: Date;
  minDate?: Date;
  months?: DatePickerMonths;
  name?: string;
  onOpenChange?: (open: boolean) => void;
  open?: boolean;
  placeholder?: string;
  size?: InputSize;
  /** The day marked as today. Defaults to the current date. */
  today?: Date;
};

export interface DatePickerSingleProps extends DatePickerSharedProps {
  defaultValue?: Date;
  mode?: 'single';
  onValueChange?: (value: Date | undefined) => void;
  value?: Date;
}

export interface DatePickerRangeProps extends DatePickerSharedProps {
  defaultValue?: DateRangeValue;
  mode: 'range';
  onValueChange?: (value: DateRangeValue) => void;
  value?: DateRangeValue;
}

export type DatePickerProps = DatePickerSingleProps | DatePickerRangeProps;
