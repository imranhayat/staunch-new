import { scrollbarClass } from '@/shared/lib/scrollbar';

/**
 * Width, slide distance and shadow are private values of the DS detail canvas (Open decision 58),
 * not tokens yet. The height reads `--_vh` (the page height, 100vh unless the caller sets it).
 */
export const panelClass = [
  'sticky top-2 m-2 ms-0 self-start overflow-hidden rounded-2xl bg-bg-surface',
  '[--_detail-w:calc(var(--space-64)*6+var(--space-16))]',
  'h-[calc(var(--_vh,100vh)-var(--space-16))]',
  '[box-shadow:0_var(--space-24)_var(--space-64)_color-mix(in_srgb,var(--fg-default)_8%,transparent)]',
  'transition-[opacity,transform] duration-slow ease-standard motion-reduce:transition-none',
  'data-[state=open]:translate-x-0 data-[state=open]:opacity-100 data-[state=open]:delay-75',
  'data-[state=closed]:translate-x-6 data-[state=closed]:opacity-0',
].join(' ');

export const bodyClass = [
  'box-border flex h-full w-(--_detail-w) flex-col gap-5 overflow-auto p-6',
  scrollbarClass,
].join(' ');

export const headClass = [
  'flex items-start gap-3',
  '*:data-[slot=avatar]:size-control-lg *:data-[slot=avatar]:flex-none',
].join(' ');

export const titleClass = 'min-w-0 flex-1';

export const titleTextClass = 'm-0 text-heading-sm font-semibold';

export const descriptionClass = 'm-0 mt-0.5 text-body-sm text-fg-muted';

export const actionsClass = 'flex flex-wrap gap-2';

export const statsClass = 'grid grid-cols-2 gap-2';

export const statClass = 'flex flex-col gap-2 rounded-md border border-subtle px-4 py-3';

export const statLabelClass = 'text-body-sm font-medium text-fg-muted';

export const statValueClass = 'text-heading-md font-semibold';

export const sectionClass = 'flex flex-col items-stretch gap-3 border-t border-subtle pt-5';

export const sectionTitleClass = 'm-0 text-body-base font-medium text-fg-default';

export const footClass = 'mt-auto flex justify-end gap-2 border-t border-subtle pt-4';

/**
 * Button grows its `sm` size to 40 inside the panel, but the DS only does that for text buttons
 * (`.detail-panel .btn`), not `.icon-btn`. Put this on icon-only buttons in the panel (close, more).
 */
export const detailIconButtonClass =
  'in-data-[slot=detail-panel]:[--_h:var(--size-control-sm)]! in-data-[slot=detail-panel]:[--_px:--spacing(0)]! in-data-[slot=detail-panel]:text-body-sm!';
