import { memo } from 'react';

import { cn } from '@/shared/lib/utils';

import { cellClass, dayClass } from './constants';
import type { CalendarDayProps } from './types';
import { formatDayLabel } from './utils';

export const CalendarDay = memo(function CalendarDay({
  date,
  disabled,
  focused,
  forceState,
  onKeyDown,
  onSelect,
  outside,
  range,
  selected,
  today,
}: CalendarDayProps) {
  const inactive = Boolean(disabled || outside);

  return (
    <td
      aria-selected={selected || undefined}
      className={`group/cell ${cellClass}`}
      data-outside={outside || undefined}
      data-range={range}
      data-selected={selected || undefined}
      data-slot="calendar-day"
      data-today={today || undefined}
      role="gridcell"
    >
      <button
        aria-current={today && !outside ? 'date' : undefined}
        aria-disabled={inactive || undefined}
        aria-hidden={outside || undefined}
        aria-label={formatDayLabel(date)}
        aria-pressed={selected || undefined}
        className={cn(dayClass, outside && 'pointer-events-none')}
        data-focused={focused || undefined}
        data-force={forceState}
        disabled={disabled}
        onClick={() => {
          if (inactive) {
            return;
          }

          onSelect(date);
        }}
        onKeyDown={onKeyDown}
        tabIndex={focused ? 0 : -1}
        type="button"
      >
        {date.getDate()}
      </button>
    </td>
  );
});
