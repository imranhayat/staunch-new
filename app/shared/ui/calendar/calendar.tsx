import { useMemo } from 'react';

import { Button } from '@/shared/ui/button';

import { CalendarMonth } from './calendar-month';
import { calendarClass, footerClass, panesClass } from './constants';
import type { CalendarProps } from './types';
import { addMonths } from './utils';

/** The month grid on its own: header, weekday row, days and an optional footer. Fully controlled. */
export function Calendar({
  disabled,
  displayMonth,
  focusedDate,
  footer = false,
  maxDate,
  minDate,
  months,
  onClear,
  onDaySelect,
  onKeyDown,
  onNextMonth,
  onNextYear,
  onPrevMonth,
  onPrevYear,
  selected,
  today: todayProp,
}: CalendarProps) {
  const paneMonths = Array.from({ length: months }, (_, index) => addMonths(displayMonth, index));
  const today = useMemo(() => todayProp ?? new Date(), [todayProp]);

  return (
    <div
      className={calendarClass}
      data-disabled={disabled || undefined}
      data-months={months}
      data-slot="calendar"
    >
      <div className={panesClass}>
        {paneMonths.map((month, index) => (
          <CalendarMonth
            disabled={disabled}
            focusedDate={focusedDate}
            hiddenMonths={paneMonths.filter((_, paneIndex) => paneIndex !== index)}
            key={`${month.getFullYear()}-${month.getMonth()}`}
            maxDate={maxDate}
            minDate={minDate}
            month={month}
            onDayKeyDown={onKeyDown}
            onDaySelect={onDaySelect}
            onNextMonth={onNextMonth}
            onNextYear={onNextYear}
            onPrevMonth={onPrevMonth}
            onPrevYear={onPrevYear}
            selected={selected}
            today={today}
          />
        ))}
      </div>
      {footer ? (
        <div className={footerClass} data-slot="calendar-footer">
          <Button disabled={disabled} onClick={onClear} size="sm" type="button" variant="ghost">
            Clear
          </Button>
          <Button
            disabled={disabled}
            onClick={() => onDaySelect(today)}
            size="sm"
            type="button"
            variant="secondary"
          >
            Today
          </Button>
        </div>
      ) : null}
    </div>
  );
}
