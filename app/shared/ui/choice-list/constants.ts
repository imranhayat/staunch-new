import type { ChoiceListColumns, ChoiceListLayout } from './types';

export const listClass = 'flex flex-col gap-2';

export const gridClass = 'grid gap-2 max-sm:grid-cols-2';

export const layoutClass: Record<ChoiceListLayout, string> = {
  stack: listClass,
  grid: gridClass,
};

export const columnsClass: Record<ChoiceListColumns, string> = {
  2: 'grid-cols-2',
  3: 'grid-cols-3',
  4: 'grid-cols-4',
  5: 'grid-cols-5',
};

/** An icon-over-label toggle: the outline `Toggle` reshaped into a column that fills its grid cell. */
export const tileClass = [
  'h-auto! min-w-0! flex-col items-start justify-start gap-1.5 rounded-row px-3 py-2.5 text-start text-label-13 text-fg-default',
  '[&>span]:max-w-full [&>span]:truncate',
  '[&_svg]:size-icon-sm [&_svg]:text-fg-secondary',
  'aria-pressed:text-fg-default aria-pressed:inset-ring-1 aria-pressed:inset-ring-bg-primary aria-pressed:[&_svg]:text-fg-primary',
  'data-[state=on]:text-fg-default data-[state=on]:inset-ring-1 data-[state=on]:inset-ring-bg-primary data-[state=on]:[&_svg]:text-fg-primary',
].join(' ');
