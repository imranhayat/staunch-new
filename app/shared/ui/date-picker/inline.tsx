import { cn } from '@/shared/lib/utils';
import { Calendar } from '@/shared/ui/calendar';

import type { DatePickerProps } from './types';
import { useDatePicker } from './use-date-picker';

/** The calendar on its own, without a field or a popover. */
export function DatePickerInline(props: DatePickerProps) {
  const { className, footer, today } = props;
  const state = useDatePicker(props);

  return (
    <div className={cn('inline-flex', className)} data-slot="date-picker-inline">
      <Calendar
        disabled={state.disabled}
        displayMonth={state.displayMonth}
        focusedDate={state.focusedDate}
        footer={footer}
        maxDate={state.maxDate}
        minDate={state.minDate}
        months={state.months}
        onClear={state.clearValue}
        onDaySelect={state.onDaySelect}
        onKeyDown={state.onCalendarKeyDown}
        onNextMonth={state.onNextMonth}
        onNextYear={state.onNextYear}
        onPrevMonth={state.onPrevMonth}
        onPrevYear={state.onPrevYear}
        selected={state.selected}
        today={today}
      />
    </div>
  );
}
