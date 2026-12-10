import { RepeatIcon } from '@/shared/ui/icons';

import { repeatIconClass } from './constants';
import type { EventChipProps } from './types';
import { getEventChipClassNames } from './utils';

/** An event's title and time, with a small repeat icon when it is one of a series. */
export function EventChip({
  repeatIcon: RepeatGlyph = RepeatIcon,
  repeatLabel,
  timeClass,
  timeText,
  title,
  titleClass,
}: EventChipProps) {
  const classes = getEventChipClassNames({ timeClass, titleClass });

  return (
    <>
      <div
        className={classes.title}
        data-slot="event-chip-title"
        data-state={repeatLabel ? 'recurring' : undefined}
      >
        {repeatLabel ? (
          <RepeatGlyph
            aria-label={`Repeats: ${repeatLabel}`}
            className={repeatIconClass}
            role="img"
          />
        ) : null}
        {title}
      </div>
      {timeText ? (
        <div className={classes.time} data-slot="event-chip-time">
          {timeText}
        </div>
      ) : null}
    </>
  );
}
