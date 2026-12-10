import { useMemo } from 'react';

import { useStableCallback } from '@/shared/lib/use-latest-ref';
import { Button } from '@/shared/ui/button';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronsLeftIcon,
  ChevronsRightIcon,
} from '@/shared/ui/icons';

import { CalendarDay } from './calendar-day';
import {
  gridClass,
  headClass,
  navGroupClass,
  paneClass,
  titleClass,
  WEEKDAY_LABELS,
  weekdayClass,
} from './constants';
import type { CalendarMonthProps, CalendarRangePart, DateRangeValue } from './types';
import {
  formatMonthYear,
  getMonthGrid,
  getVisibleWeeks,
  isDayDisabled,
  isHiddenOverflowDay,
  isSameDay,
  isSameMonth,
} from './utils';

function getRangePart(date: Date, selected: DateRangeValue): CalendarRangePart | undefined {
  const { from, to } = selected;

  if (!from || !to || isSameDay(from, to)) {
    return undefined;
  }

  if (isSameDay(date, from)) {
    return 'start';
  }

  if (isSameDay(date, to)) {
    return 'end';
  }

  return date > from && date < to ? 'mid' : undefined;
}

export function CalendarMonth({
  disabled,
  focusedDate,
  hiddenMonths = [],
  maxDate,
  minDate,
  month,
  onDayKeyDown,
  onDaySelect,
  onNextMonth,
  onNextYear,
  onPrevMonth,
  onPrevYear,
  selected,
  today,
}: CalendarMonthProps) {
  const monthTime = month.getTime();
  // eslint-disable-next-line react-hooks/exhaustive-deps -- keyed on the timestamp so a new Date with the same value reuses the grid
  const weeks = useMemo(() => getVisibleWeeks(getMonthGrid(month), month), [monthTime]);
  const stableKeyDown = useStableCallback(onDayKeyDown);
  const stableSelect = useStableCallback(onDaySelect);
  const monthLabel = formatMonthYear(month);

  return (
    <div className={paneClass} data-slot="calendar-month">
      <div className={headClass} data-slot="calendar-header">
        <div className={navGroupClass}>
          <Button
            aria-label="Previous year"
            disabled={disabled}
            onClick={onPrevYear}
            size="icon-sm"
            type="button"
            variant="ghost"
          >
            <ChevronsLeftIcon />
          </Button>
          <Button
            aria-label="Previous month"
            disabled={disabled}
            onClick={onPrevMonth}
            size="icon-sm"
            type="button"
            variant="ghost"
          >
            <ChevronLeftIcon />
          </Button>
        </div>
        <div aria-live="polite" className={titleClass}>
          {monthLabel}
        </div>
        <div className={navGroupClass}>
          <Button
            aria-label="Next month"
            disabled={disabled}
            onClick={onNextMonth}
            size="icon-sm"
            type="button"
            variant="ghost"
          >
            <ChevronRightIcon />
          </Button>
          <Button
            aria-label="Next year"
            disabled={disabled}
            onClick={onNextYear}
            size="icon-sm"
            type="button"
            variant="ghost"
          >
            <ChevronsRightIcon />
          </Button>
        </div>
      </div>
      <table aria-label={monthLabel} className={gridClass} data-slot="calendar-grid" role="grid">
        <thead>
          <tr>
            {WEEKDAY_LABELS.map(({ abbr, label }) => (
              <th abbr={abbr} className={weekdayClass} key={abbr} scope="col">
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week) => (
            <tr key={week[0].getTime()}>
              {week.map((date) => {
                const outside = !isSameMonth(date, month);
                const dayKey = `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;

                if (outside && isHiddenOverflowDay(date, hiddenMonths)) {
                  return <td key={dayKey} role="gridcell" />;
                }

                const isEdge =
                  Boolean(selected.from && isSameDay(date, selected.from)) ||
                  Boolean(selected.to && isSameDay(date, selected.to));
                const dayDisabled =
                  !outside && (Boolean(disabled) || isDayDisabled(date, minDate, maxDate));

                return (
                  <CalendarDay
                    date={date}
                    disabled={dayDisabled}
                    focused={!dayDisabled && isSameDay(date, focusedDate)}
                    key={dayKey}
                    onKeyDown={stableKeyDown}
                    onSelect={stableSelect}
                    outside={outside}
                    range={outside ? undefined : getRangePart(date, selected)}
                    selected={!outside && isEdge}
                    today={!outside && isSameDay(date, today)}
                  />
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
