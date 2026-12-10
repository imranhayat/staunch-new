import type { TreeDotTone, TreeTileTone } from './types';

export const treeClass = 'm-0 flex list-none flex-col gap-0.5 p-0';

export const groupClass = 'm-0 mt-0.5 flex list-none flex-col gap-0.5 p-0';

/** The rich variant draws a hairline connector under each branch, as the design's case list does. */
export const richGroupClass =
  'm-0 ms-4.75 mt-0.5 mb-2 flex list-none flex-col gap-0.5 border-s border-default p-0 ps-3';

export const itemClass = [
  'outline-none',
  '[&:focus-visible>[data-slot=tree-row]]:[box-shadow:inset_0_0_0_var(--border-width)_var(--border-focus),var(--shadow-focus)]',
].join(' ');

const overlayClass = [
  'group/row [--_ov:transparent] [background-image:linear-gradient(var(--_ov),var(--_ov))]',
  String.raw`[transition:--\_ov_var(--duration-fast)_var(--ease-standard)]`,
  'hover:[--_ov:var(--state-hover)] active:[--_ov:var(--state-pressed)]',
  'data-disabled:cursor-not-allowed data-disabled:[--_ov:transparent] data-disabled:hover:[--_ov:transparent] data-disabled:active:[--_ov:transparent]',
].join(' ');

export const rowClass = [
  'flex h-control-sm cursor-pointer items-center gap-1 rounded-md pe-2 font-body text-body-base text-fg-default',
  'data-selected:bg-bg-muted data-selected:text-fg-default',
  'data-disabled:text-fg-muted',
  overlayClass,
].join(' ');

/** Indent per level: 8px, then 16px more for each level below the first. */
export const levelPaddingClass: Record<number, string> = {
  1: 'ps-2',
  2: 'ps-6',
  3: 'ps-10',
  4: 'ps-14',
  5: 'ps-18',
};

export const richRowClass = [
  'flex w-full cursor-pointer items-center gap-2 rounded-md p-2 font-body text-fg-default',
  'data-selected:bg-bg-neutral-subtle',
  'data-disabled:text-fg-muted',
  overlayClass,
].join(' ');

export const labelClass = 'min-w-0 flex-1 truncate';

export const countClass = 'text-body-sm';

export const partToneClass = {
  idle: 'text-fg-secondary group-hover/row:text-fg-default group-active/row:text-fg-default',
  selected: 'text-fg-default',
  disabled: 'text-fg-muted',
} as const;

export const toggleClass = 'grid size-icon-md shrink-0 place-items-center';

export const iconClass = 'grid size-icon-md shrink-0 place-items-center [&_svg]:size-full';

export const chevronClass =
  'size-icon-sm transition-transform duration-fast ease-standard motion-reduce:transition-none';

export const richTextClass = 'flex min-w-0 flex-1 flex-col';

export const richLabelClass =
  'truncate text-label-sm font-medium text-fg-default group-data-disabled/row:text-fg-muted';

export const richDescriptionClass = 'truncate text-body-sm text-fg-secondary';

export const richTileClass: Record<TreeTileTone, string> = {
  neutral: '',
  brand: 'bg-[color-mix(in_srgb,var(--bg-primary)_16%,var(--bg-surface))] text-fg-default',
};

export const richTileSelectedClass = 'bg-bg-surface text-fg-default';

export const richTrailingClass = 'flex shrink-0 items-center';

export const richChevronClass = 'flex shrink-0 text-fg-muted';

export const dotClass = 'block size-2 shrink-0 rounded-full';

export const dotToneClass: Record<TreeDotTone, string> = {
  neutral: 'bg-fg-muted',
  success: 'bg-fg-success',
  warning: 'bg-dot-warning',
  danger: 'bg-bg-danger',
  brand: 'bg-bg-primary',
};
