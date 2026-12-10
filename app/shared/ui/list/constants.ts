import type { ListBodyVariant, ListDotTone, ListRowVariant } from './types';

export const listClass = 'flex min-h-0 flex-col';

export const listHeadClass =
  'flex justify-between gap-4 px-2 pt-1 pb-2 text-label-sm font-medium text-fg-muted';

export const listBodyClass: Record<ListBodyVariant, string> = {
  cards: 'flex flex-col gap-2',
  feed: 'flex min-w-0 flex-col overflow-hidden rounded-xl border border-subtle bg-bg-surface shadow-sm',
};

/** Row shadow and selected edge are private values of the DS list (Open decision 58), not tokens yet. */
const rowShadowVars = [
  '[--_row-sh:0_var(--space-2)_var(--space-8)_color-mix(in_srgb,var(--fg-default)_5%,transparent),0_0_0_var(--border-width)_color-mix(in_srgb,var(--fg-default)_3%,transparent)]',
  '[--_row-sh-hover:0_var(--space-8)_var(--space-24)_color-mix(in_srgb,var(--fg-default)_8%,transparent)]',
  '[--_row-edge-selected:color-mix(in_srgb,var(--fg-primary)_30%,transparent)]',
].join(' ');

const cardRowClass = [
  'group/list-row flex items-center gap-4 rounded-xl border border-subtle bg-bg-surface px-5 py-4',
  'cursor-pointer text-inherit no-underline',
  '[box-shadow:var(--_row-sh)]',
  'transition-[background-color,border-color,box-shadow] duration-base ease-standard',
  'hover:border-default hover:[box-shadow:var(--_row-sh-hover)]',
  'aria-selected:border-(color:--_row-edge-selected) aria-selected:bg-bg-primary-subtle',
  'data-[state=selected]:border-(color:--_row-edge-selected) data-[state=selected]:bg-bg-primary-subtle',
  'focus-visible:outline-none focus-visible:shadow-focus',
  '*:data-[slot=avatar]:shrink-0 *:data-[slot=badge]:shrink-0',
  rowShadowVars,
].join(' ');

const feedRowClass = [
  'group/list-row grid min-h-control-lg items-center gap-x-4 border-b border-subtle px-5 last:border-b-0',
  'grid-cols-[calc(var(--spacing)*2)_calc(var(--spacing)*55)_minmax(0,1fr)_calc(var(--spacing)*37)]',
  'cursor-pointer text-inherit no-underline',
  'transition-[background-color] duration-base ease-standard',
  'hover:bg-bg-primary-faint',
  'aria-selected:bg-bg-primary-subtle data-[state=selected]:bg-bg-primary-subtle',
  'focus-visible:outline-none focus-visible:inset-ring-3 focus-visible:inset-ring-ring-focus',
].join(' ');

export const rowVariantClass: Record<ListRowVariant, string> = {
  card: cardRowClass,
  feed: feedRowClass,
};

export const rowMainClass = 'flex min-w-0 flex-1 flex-col';

export const rowTitleClass = [
  'truncate text-label-base font-medium text-fg-default',
  'group-aria-selected/list-row:text-fg-primary group-data-[state=selected]/list-row:text-fg-primary',
].join(' ');

export const rowSubClass = 'truncate text-body-sm text-fg-muted';

export const rowMetaClass = [
  'w-24 flex-none text-body-sm text-fg-secondary',
  '[&_strong]:text-label-sm [&_strong]:font-medium [&_strong]:text-fg-default',
  'in-data-[detail=open]:hidden',
].join(' ');

export const rowGoClass = 'size-icon-sm! flex-none text-fg-muted';

export const dotClass = 'size-2 rounded-full bg-transparent';

export const dotUnreadClass: Record<ListDotTone, string> = {
  primary: 'group-data-[unread]/list-row:bg-bg-primary',
  danger: 'group-data-[unread]/list-row:bg-fg-danger',
  warning: 'group-data-[unread]/list-row:bg-fg-warning',
};

export const whoClass = 'flex min-w-0 items-center gap-3';

export const nameClass = [
  'truncate text-label-sm font-medium text-fg-secondary',
  'group-data-[unread]/list-row:font-semibold group-data-[unread]/list-row:text-fg-default',
].join(' ');

export const messageClass = [
  'flex min-w-0 items-center gap-2 text-body-sm text-fg-secondary',
  'group-data-[unread]/list-row:text-fg-default',
].join(' ');

export const subjectClass = [
  'font-normal whitespace-nowrap',
  'group-data-[unread]/list-row:font-semibold group-data-[unread]/list-row:text-fg-default',
].join(' ');

export const messageTextClass = 'truncate';

export const endClass = 'group/end relative flex h-control-sm items-center justify-end';

export const timeClass = [
  'text-body-sm whitespace-nowrap text-fg-secondary',
  'group-data-[unread]/list-row:text-fg-default',
  'group-has-[[data-slot=list-row-actions]]/end:group-hover/list-row:opacity-0',
  'group-has-[[data-slot=list-row-actions]]/end:group-focus-within/list-row:opacity-0',
].join(' ');

export const actionsClass = [
  'absolute inset-y-0 end-0 flex items-center gap-1 opacity-0',
  'group-hover/list-row:opacity-100 group-focus-within/list-row:opacity-100',
].join(' ');
