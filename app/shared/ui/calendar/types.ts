import type { KeyboardEvent } from 'react';

export const CALENDAR_MONTHS = [1, 2] as const;

export type CalendarMonths = (typeof CALENDAR_MONTHS)[number];

export type DateRangeValue = {
  from?: Date;
  to?: Date;
};

export type CalendarRangePart = 'start' | 'mid' | 'end';

export type CalendarDayForceState = 'focus' | 'hover' | 'pressed';

export type CalendarDayProps = {
  date: Date;
  disabled?: boolean;
  focused: boolean;
  /** Draws a hover, pressed or focus state without interaction, for static specimens. */
  forceState?: CalendarDayForceState;
  onKeyDown: (event: KeyboardEvent) => void;
  onSelect: (date: Date) => void;
  outside: boolean;
  range?: CalendarRangePart;
  selected: boolean;
  today: boolean;
};

export type CalendarMonthProps = {
  disabled?: boolean;
  focusedDate: Date;
  hiddenMonths?: Date[];
  maxDate?: Date;
  minDate?: Date;
  month: Date;
  onDayKeyDown: (event: KeyboardEvent) => void;
  onDaySelect: (date: Date) => void;
  onNextMonth: () => void;
  onNextYear: () => void;
  onPrevMonth: () => void;
  onPrevYear: () => void;
  selected: DateRangeValue;
  today: Date;
};

export type CalendarProps = {
  disabled?: boolean;
  displayMonth: Date;
  focusedDate: Date;
  /** Adds the Clear and Today buttons under the grid. */
  footer?: boolean;
  maxDate?: Date;
  minDate?: Date;
  months: CalendarMonths;
  onClear: () => void;
  onDaySelect: (date: Date) => void;
  onKeyDown: (event: KeyboardEvent) => void;
  onNextMonth: () => void;
  onNextYear: () => void;
  onPrevMonth: () => void;
  onPrevYear: () => void;
  selected: DateRangeValue;
  /** The day marked as today. Defaults to the current date. */
  today?: Date;
};
