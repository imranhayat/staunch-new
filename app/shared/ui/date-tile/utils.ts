import { parseIsoDate, toIsoDate } from '@/shared/lib/dates';
import { cn } from '@/shared/lib/utils';

import { dateTileClass, dayClass, monthClass, monthSizeClass, statusClass } from './constants';
import type { DateTileStatus } from './types';

export function toTileDate(value: Date | string) {
  const date = typeof value === 'string' ? parseIsoDate(value) : value;
  return date && !Number.isNaN(date.getTime()) ? date : undefined;
}

export function getTileParts(date: Date, locale: string) {
  return {
    dateTime: toIsoDate(date),
    day: String(date.getDate()),
    month: new Intl.DateTimeFormat(locale, { month: 'short' }).format(date),
  };
}

export function getDateTileClassNames(status: DateTileStatus, className?: string) {
  const parts = statusClass[status];
  return {
    day: cn(dayClass, parts.day),
    month: `${cn(monthClass, parts.month)} ${monthSizeClass}`,
    root: cn(dateTileClass, parts.root, className),
  };
}
