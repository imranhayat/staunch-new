import { CALENDAR_CELLS, DAYS_IN_WEEK } from './constants';

export function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function startOfMonth(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

export function addMonths(date: Date, amount: number) {
  return new Date(date.getFullYear(), date.getMonth() + amount, 1);
}

export function addYears(date: Date, amount: number) {
  return new Date(date.getFullYear() + amount, date.getMonth(), 1);
}

export function addDays(date: Date, amount: number) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + amount);
}

export function isSameDay(left: Date, right: Date) {
  return (
    left.getFullYear() === right.getFullYear() &&
    left.getMonth() === right.getMonth() &&
    left.getDate() === right.getDate()
  );
}

export function isSameMonth(left: Date, right: Date) {
  return left.getFullYear() === right.getFullYear() && left.getMonth() === right.getMonth();
}

export function isBeforeDay(left: Date, right: Date) {
  return startOfDay(left).getTime() < startOfDay(right).getTime();
}

export function isAfterDay(left: Date, right: Date) {
  return startOfDay(left).getTime() > startOfDay(right).getTime();
}

export function isDayDisabled(date: Date, minDate?: Date, maxDate?: Date) {
  if (minDate && isBeforeDay(date, minDate)) {
    return true;
  }

  if (maxDate && isAfterDay(date, maxDate)) {
    return true;
  }

  return false;
}

export function clampToRange(date: Date, minDate?: Date, maxDate?: Date) {
  if (minDate && isBeforeDay(date, minDate)) {
    return startOfDay(minDate);
  }

  if (maxDate && isAfterDay(date, maxDate)) {
    return startOfDay(maxDate);
  }

  return startOfDay(date);
}

export function isMonthVisible(date: Date, displayMonth: Date, months: number) {
  const first = startOfMonth(displayMonth);
  const afterLast = addMonths(first, months);

  return !isBeforeDay(date, first) && isBeforeDay(date, afterLast);
}

export function getMonthGrid(month: Date) {
  const first = startOfMonth(month);
  const gridStart = new Date(first.getFullYear(), first.getMonth(), 1 - first.getDay());

  return Array.from({ length: CALENDAR_CELLS }, (_, index) => {
    return new Date(gridStart.getFullYear(), gridStart.getMonth(), gridStart.getDate() + index);
  });
}

const dayLabelFormatter = new Intl.DateTimeFormat('en-US', {
  day: 'numeric',
  month: 'long',
  weekday: 'long',
  year: 'numeric',
});

export function formatDayLabel(date: Date) {
  return dayLabelFormatter.format(date);
}

export function formatMonthYear(date: Date) {
  return date.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });
}

export function isHiddenOverflowDay(date: Date, hiddenMonths: Date[]) {
  return hiddenMonths.some((month) => isSameMonth(date, month));
}

/** Weeks that hold at least one day of `month`: five or six rows, never an empty trailing week. */
export function getVisibleWeeks(days: Date[], month: Date) {
  const weeks: Date[][] = [];

  for (let start = 0; start < days.length; start += DAYS_IN_WEEK) {
    const week = days.slice(start, start + DAYS_IN_WEEK);

    if (week.some((date) => isSameMonth(date, month))) {
      weeks.push(week);
    }
  }

  return weeks;
}
