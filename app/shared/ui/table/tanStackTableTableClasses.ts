import type { PinColumnMeta } from './tanStackTableTypes';

/** `.table-card`: white wrapper, hairline edge, no resting shadow beyond `shadow-sm`. */
export const tableCardClass =
  'flex min-w-0 flex-col overflow-hidden rounded-table border border-subtle bg-bg-surface text-fg-default shadow-sm [--_maxh:none] data-[sticky]:[--_maxh:360px]';

/** `.table-scroll`. */
export const tableScrollClass =
  'relative min-h-0 max-h-(--_maxh) overflow-auto focus-visible:[box-shadow:inset_0_0_0_var(--border-width)_var(--border-focus),inset_0_0_0_var(--space-4)_var(--state-focus)]';

export const tableClass =
  'w-full border-separate border-spacing-0 text-body-base font-regular text-start';

export const headerCellClass =
  'group/th sticky top-0 z-(--z-sticky) h-control-md border-b border-subtle bg-bg-table-header px-3 text-start align-middle text-label-sm font-medium text-fg-tertiary first:ps-5 last:pe-5 group-data-[density=compact]/table:first:ps-3 group-data-[density=compact]/table:last:pe-3';

/**
 * Body cells paint the row wash (`--_wash`, set on the row) as their background colour and the pressed
 * overlay (`--_ov`) as a gradient on top, as the DS does.
 */
export const bodyCellClass =
  'h-control-lg border-b border-subtle bg-(color:--_wash) px-3 text-start align-middle [background-image:linear-gradient(var(--_ov),var(--_ov))] group-last/row:border-b-0 first:ps-5 last:pe-5 group-data-[density=compact]/table:h-control-md group-data-[density=compact]/table:first:ps-3 group-data-[density=compact]/table:last:pe-3';

/** Row fill and states. Hover and selected share the row-wash variable; checked rows use the faint tint. */
export const bodyRowClass = [
  'group/row [--_wash:transparent]',
  'aria-selected:[--_wash:var(--bg-primary-faint)] has-[input[type=checkbox]:checked]:[--_wash:var(--bg-primary-faint)]',
  'data-[interactive]:cursor-pointer data-[interactive]:hover:not-aria-selected:[--_wash:var(--bg-primary-hover)]',
  'focus-visible:outline-none focus-visible:[&>td]:[box-shadow:inset_0_var(--border-width)_0_var(--border-focus),inset_0_calc(var(--border-width)_*_-1)_0_var(--border-focus)]!',
  // `data-force` pins a state on a specimen so it can be reviewed without interacting.
  'data-[force=hover]:not-aria-selected:[--_wash:var(--bg-primary-hover)]',
  'data-[force=focus]:outline-none data-[force=focus]:[&>td]:[box-shadow:inset_0_var(--border-width)_0_var(--border-focus),inset_0_calc(var(--border-width)_*_-1)_0_var(--border-focus)]!',
].join(' ');

/** Pinned body cells stay opaque so scrolled columns do not show through; the wash is layered on top. */
export const pinnedBodyCellClass =
  'bg-bg-surface [background-image:linear-gradient(var(--_ov),var(--_ov)),linear-gradient(var(--_wash),var(--_wash))]';

/** A frozen column's header is opaque (dark `bg-table-header` is translucent), so scrolled headers do not show through. */
export const frozenHeaderCellClass =
  'bg-bg-surface [background-image:linear-gradient(var(--bg-table-header),var(--bg-table-header))]';

/** Hairline on a start-pinned cell so scrolled columns do not blend into it. */
export const pinnedStartEdgeClass = 'shadow-[1px_0_0_0_var(--border-subtle)]!';

/** `.sort`: a header button that carries the icon, the label and the sort chevron. */
export const sortButtonClass =
  'inline-flex max-w-full cursor-pointer items-center gap-1 -mx-2 rounded-xs border-0 bg-transparent px-2 py-1 text-inherit [--_ov:transparent] [background-image:linear-gradient(var(--_ov),var(--_ov))] outline-none select-none hover:text-fg-default active:text-fg-default focus-visible:[box-shadow:inset_0_0_0_var(--border-width)_var(--border-focus),var(--shadow-focus)] group-data-[force=hover]/th:text-fg-default group-data-[force=pressed]/th:text-fg-default group-data-[force=focus]/th:[box-shadow:inset_0_0_0_var(--border-width)_var(--border-focus),var(--shadow-focus)]';

const headerIconBase =
  'inline-block size-icon-sm shrink-0 transition-[color,fill] duration-fast ease-standard group-hover/th:text-fg-accent group-hover/th:fill-bg-primary-subtle group-data-[force=hover]/th:text-fg-accent group-data-[force=hover]/th:fill-bg-primary-subtle';

/** Column icon (required by the DS) before the label: outline, dual-tone on header hover. */
export function headerIconClass(sorted: boolean): string {
  return `${headerIconBase} me-1.5 align-[-3px] ${sorted ? 'text-fg-default' : 'text-fg-tertiary'}`;
}

/** Trailing sort chevron. Unsorted ones appear only while the header is hovered (`th-sort-icon`). */
export function sortIconClass(sorted: boolean): string {
  return sorted
    ? `size-icon-sm shrink-0 text-fg-default transition-[color,fill] duration-fast ease-standard group-hover/th:text-fg-accent group-hover/th:fill-bg-primary-subtle`
    : 'size-icon-sm shrink-0 text-fg-tertiary opacity-0 transition-opacity duration-fast ease-standard group-hover/th:text-fg-accent group-hover/th:fill-bg-primary-subtle group-hover/th:opacity-100 group-data-[force]/th:opacity-100';
}

export function alignClass(align: PinColumnMeta['align'], numeric?: boolean): string {
  if (numeric) return 'text-start tabular-nums';
  if (align === 'right') return 'text-end';
  if (align === 'center') return 'text-center';
  return 'text-start';
}
