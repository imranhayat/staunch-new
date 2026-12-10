export const WEEKDAY_LABELS = [
  { abbr: 'Sunday', label: 'Su' },
  { abbr: 'Monday', label: 'Mo' },
  { abbr: 'Tuesday', label: 'Tu' },
  { abbr: 'Wednesday', label: 'We' },
  { abbr: 'Thursday', label: 'Th' },
  { abbr: 'Friday', label: 'Fr' },
  { abbr: 'Saturday', label: 'Sa' },
] as const;

export const DAYS_IN_WEEK = 7;

export const CALENDAR_WEEKS = 6;

export const CALENDAR_CELLS = DAYS_IN_WEEK * CALENDAR_WEEKS;

/** `.calendar`: the surface of the popover and of the inline calendar. */
export const calendarClass =
  'inline-flex w-max flex-col gap-2 rounded-xl border border-solid border-subtle bg-bg-elevated p-3 text-fg-default shadow-md [--_cell:var(--size-control-md)]';

export const panesClass = 'flex gap-3';

export const paneClass = 'flex flex-col gap-2';

export const headClass = 'flex items-center justify-between gap-2';

export const navGroupClass = 'flex items-center';

export const titleClass = 'flex-1 text-center font-body text-label-base font-medium';

export const gridClass = 'table-fixed border-collapse';

export const weekdayClass =
  'h-control-sm w-(--_cell) p-0 text-center font-body text-label-sm font-medium text-fg-secondary';

/** Range band: the cell draws it behind the day (`data-range`). */
export const cellClass = [
  'relative size-(--_cell) p-0 text-center',
  "data-[range]:before:absolute data-[range]:before:inset-y-0 data-[range]:before:bg-bg-primary-subtle data-[range]:before:content-['']",
  'data-[range=mid]:before:inset-x-0',
  'data-[range=start]:before:start-1/2 data-[range=start]:before:end-0',
  'data-[range=end]:before:start-0 data-[range=end]:before:end-1/2',
].join(' ');

export const dayClass = [
  'relative grid size-full cursor-pointer place-items-center rounded-md border-0 bg-transparent p-0 font-body text-body-base text-fg-default [font-variant-numeric:tabular-nums] outline-none',
  '[--_ov:transparent] [background-image:linear-gradient(var(--_ov),var(--_ov))]',
  String.raw`[transition:--\_ov_var(--duration-fast)_var(--ease-standard)]`,
  'aria-[current=date]:[box-shadow:inset_0_0_0_var(--border-width)_var(--border-default)]',
  'hover:[--_ov:var(--state-hover)] active:[--_ov:var(--state-pressed)]',
  'data-[force=hover]:[--_ov:var(--state-hover)] data-[force=pressed]:[--_ov:var(--state-pressed)]',
  'data-[force=focus]:[box-shadow:inset_0_0_0_var(--border-width)_var(--border-focus),var(--shadow-focus)]',
  'focus-visible:[box-shadow:inset_0_0_0_var(--border-width)_var(--border-focus),var(--shadow-focus)]',
  'group-data-[outside]/cell:text-fg-secondary group-data-[outside]/cell:hover:text-fg-default group-data-[outside]/cell:active:text-fg-default',
  'group-aria-selected/cell:bg-bg-primary group-aria-selected/cell:text-fg-on-primary',
  'group-data-[range=mid]/cell:bg-transparent group-data-[range=mid]/cell:text-fg-default',
  'disabled:cursor-not-allowed disabled:text-fg-muted disabled:[--_ov:transparent]',
].join(' ');

export const footerClass =
  'flex items-center justify-between gap-2 border-t border-solid border-subtle pt-2';
