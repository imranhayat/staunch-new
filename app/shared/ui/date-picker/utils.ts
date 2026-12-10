import { startOfDay } from '@/shared/ui/calendar';

import type { DateRangeValue } from './types';

export {
  addDays,
  addMonths,
  addYears,
  clampToRange,
  formatDayLabel,
  formatMonthYear,
  getMonthGrid,
  getVisibleWeeks,
  isAfterDay,
  isBeforeDay,
  isDayDisabled,
  isHiddenOverflowDay,
  isMonthVisible,
  isSameDay,
  isSameMonth,
  startOfDay,
  startOfMonth,
} from '@/shared/ui/calendar';

const SHORT_MONTH_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

/** The DS date format: 14 Oct 2026. */
export function formatDisplayDate(date?: Date) {
  if (!date) {
    return '';
  }

  return `${date.getDate()} ${SHORT_MONTH_NAMES[date.getMonth()]} ${date.getFullYear()}`;
}

export function formatDisplayValue(selected: DateRangeValue, isRange: boolean) {
  if (!selected.from) {
    return '';
  }

  if (!isRange || !selected.to) {
    return formatDisplayDate(selected.from);
  }

  return `${formatDisplayDate(selected.from)} – ${formatDisplayDate(selected.to)}`;
}

export function formatISODate(date?: Date) {
  if (!date) {
    return '';
  }

  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${date.getFullYear()}-${month}-${day}`;
}

export function formatHiddenValue(selected: DateRangeValue, isRange: boolean) {
  if (!selected.from) {
    return '';
  }

  if (!isRange || !selected.to) {
    return formatISODate(selected.from);
  }

  return `${formatISODate(selected.from)}/${formatISODate(selected.to)}`;
}

export function isInRange(date: Date, from?: Date, to?: Date) {
  if (!from || !to) {
    return false;
  }

  const time = startOfDay(date).getTime();
  const start = startOfDay(from).getTime();
  const end = startOfDay(to).getTime();

  return time > start && time < end;
}

export function toRangeValue(
  value: Date | DateRangeValue | undefined,
  isRange: boolean,
): DateRangeValue {
  if (value == null) {
    return {};
  }

  if (value instanceof Date) {
    return { from: value };
  }

  if (isRange) {
    return value;
  }

  return { from: value.from };
}
