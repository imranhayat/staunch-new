import type { ComponentProps } from 'react';

/** Tint of the tile: attended and missed are past outcomes, upcoming and pending are still open. */
export const DATE_TILE_STATUSES = ['neutral', 'attended', 'missed', 'upcoming', 'pending'] as const;

export type DateTileStatus = (typeof DATE_TILE_STATUSES)[number];

export interface DateTileProps extends Omit<ComponentProps<'time'>, 'children' | 'dateTime'> {
  /** A local day: a `Date` or a `YYYY-MM-DD` string. Invalid values render nothing. */
  date: Date | string;
  /** BCP 47 tag for the month abbreviation. Defaults to `en-US`. */
  locale?: string;
  /** The tint is decoration; pair it with the status in words nearby, or give it here for screen readers. */
  statusLabel?: string;
  status?: DateTileStatus;
}
