export type TimeParts = { hour: number; minute: number };

export type Period = 'AM' | 'PM';

export const PERIODS: Period[] = ['AM', 'PM'];

const pad = (value: number) => String(value).padStart(2, '0');

export function parseTime(value: string | undefined): TimeParts | undefined {
  const match = /^(\d{1,2}):(\d{2})$/.exec(value ?? '');

  if (!match) {
    return undefined;
  }

  const hour = Number(match[1]);
  const minute = Number(match[2]);

  return hour < 24 && minute < 60 ? { hour, minute } : undefined;
}

export function toValue({ hour, minute }: TimeParts) {
  return `${pad(hour)}:${pad(minute)}`;
}

export function getPeriod(hour: number): Period {
  return hour < 12 ? 'AM' : 'PM';
}

/** 24-hour `hour` for a 12-hour clock face (1-12) and a period. */
export function toHour24(hour12: number, period: Period) {
  return (hour12 % 12) + (period === 'PM' ? 12 : 0);
}

export function toHour12(hour: number) {
  return hour % 12 === 0 ? 12 : hour % 12;
}

export function formatTime(parts: TimeParts | undefined, hour12: boolean) {
  if (!parts) {
    return '';
  }

  if (!hour12) {
    return toValue(parts);
  }

  return `${pad(toHour12(parts.hour))}:${pad(parts.minute)} ${getPeriod(parts.hour)}`;
}

/** Reads "9:30 AM", "09:30 pm" or "21:30". */
export function parseTyped(text: string): TimeParts | undefined {
  const match = /^(\d{1,2}):(\d{2})\s*([ap]m)?$/i.exec(text.trim());

  if (!match) {
    return undefined;
  }

  const minute = Number(match[2]);
  let hour = Number(match[1]);
  const period = match[3]?.toUpperCase() as Period | undefined;

  if (minute > 59) {
    return undefined;
  }

  if (period) {
    if (hour < 1 || hour > 12) {
      return undefined;
    }
    hour = toHour24(hour, period);
  }

  return hour < 24 ? { hour, minute } : undefined;
}

export function range(count: number, start = 0) {
  return Array.from({ length: count }, (_, index) => start + index);
}

export function roundedNow(step: number): TimeParts {
  const now = new Date();
  const total = Math.min(now.getHours() * 60 + Math.round(now.getMinutes() / step) * step, 1439);

  return { hour: Math.floor(total / 60), minute: total % 60 };
}
