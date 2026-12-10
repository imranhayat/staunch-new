import type { StatTileTone } from './types';

export const statClass = 'flex min-w-0 flex-col gap-1';

export const statLabelClass = 'text-body-sm text-fg-secondary';

export const statValueClass = 'text-display font-bold [font-variant-numeric:tabular-nums]';

export const statFootClass = 'flex items-center gap-2 text-body-sm text-fg-secondary';

export const tilesClass =
  'grid grid-cols-[repeat(auto-fit,minmax(calc(var(--space-64)*3),1fr))] gap-3';

/** The tile's tone drives its icon chip through `--_tint` and `--_fg`. */
export const tileClass = [
  '[--_tint:var(--bg-primary-subtle)] [--_fg:var(--fg-primary)]',
  'relative isolate flex items-center gap-4 overflow-hidden rounded-xl border border-subtle bg-bg-surface p-5',
].join(' ');

export const tileToneClass: Record<StatTileTone, string> = {
  brand: '',
  success: '[--_tint:var(--bg-success-subtle)] [--_fg:var(--fg-success)]',
  warning: '[--_tint:var(--bg-warning-subtle)] [--_fg:var(--fg-warning)]',
  danger: '[--_tint:var(--bg-danger-subtle)] [--_fg:var(--fg-danger)]',
};

export const tileIconClass =
  'grid size-control-lg shrink-0 place-items-center rounded-md bg-(color:--_tint) text-(color:--_fg)';

export const tileTextClass = 'flex min-w-0 flex-col';

export const tileLabelClass = 'text-label-sm font-medium text-fg-secondary';

export const tileValueClass =
  'text-display font-bold text-fg-default [font-variant-numeric:tabular-nums]';

export const tileNoteClass = 'text-body-sm text-fg-muted';
