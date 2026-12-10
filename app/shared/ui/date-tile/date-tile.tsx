import type { DateTileProps } from './types';
import { getDateTileClassNames, getTileParts, toTileDate } from './utils';

/** Month over day number, optionally tinted by an appointment status. Renders a `<time>`. */
export function DateTile({
  className,
  date,
  locale = 'en-US',
  status = 'neutral',
  statusLabel,
  ...props
}: DateTileProps) {
  const value = toTileDate(date);
  if (!value) return null;

  const { dateTime, day, month } = getTileParts(value, locale);
  const classes = getDateTileClassNames(status, className);

  return (
    <time
      {...props}
      className={classes.root}
      data-slot="date-tile"
      data-status={status}
      dateTime={dateTime}
    >
      <span className={classes.month} data-slot="date-tile-month">
        {month}
      </span>
      <b className={classes.day} data-slot="date-tile-day">
        {day}
      </b>
      {statusLabel ? <span className="sr-only">{statusLabel}</span> : null}
    </time>
  );
}
