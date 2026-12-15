import { scrollbarClass } from '@/shared/lib/scrollbar';

/** `.timepicker`: popover of scrolling columns over a footer. */
export const pickerClass =
  'inline-flex flex-col gap-1 rounded-xl border border-solid border-subtle bg-bg-elevated p-1 text-fg-default shadow-md';

export const colsClass = 'flex';

export const colClass = [
  'flex max-h-56 min-w-[calc(var(--size-control-lg)+var(--space-16))] flex-col gap-0.5 overflow-y-auto p-1 not-first:border-s not-first:border-solid not-first:border-subtle',
  scrollbarClass,
].join(' ');

export const optionClass = [
  'grid h-control-sm flex-none cursor-pointer place-items-center rounded-md border-0 bg-transparent px-2 font-body text-body-base text-fg-default [font-variant-numeric:tabular-nums] outline-none',
  '[--_ov:transparent] [background-image:linear-gradient(var(--_ov),var(--_ov))]',
  String.raw`[transition:--\_ov_var(--duration-fast)_var(--ease-standard)]`,
  'hover:[--_ov:var(--state-hover)] active:[--_ov:var(--state-pressed)]',
  'data-[force=hover]:[--_ov:var(--state-hover)] data-[force=pressed]:[--_ov:var(--state-pressed)]',
  'data-[force=focus]:[box-shadow:inset_0_0_0_var(--border-width)_var(--border-focus),var(--shadow-focus)]',
  'focus-visible:[box-shadow:inset_0_0_0_var(--border-width)_var(--border-focus),var(--shadow-focus)]',
  'aria-selected:bg-bg-primary aria-selected:text-fg-on-primary',
  'disabled:cursor-not-allowed disabled:text-fg-muted disabled:[--_ov:transparent]',
].join(' ');

export const footerClass =
  'mx-1 flex items-center justify-between gap-2 border-t border-solid border-subtle pt-2 pb-1';

export const rootClass = 'relative flex w-full min-w-0 flex-col';

/** Portalled to `document.body`, above dialogs (`--z-modal`), so no ancestor can clip it. */
export const popoverClass =
  'z-[calc(var(--z-modal)+1)] w-max max-w-[calc(100vw---spacing(8))] outline-hidden';
