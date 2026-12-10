import type { DropdownSize } from '@/shared/ui/dropdown';

/**
 * The DS combobox is one field: search icon, the typing input (and, when multiple, the chips) and a
 * caret. Edge and ring follow `.select`: hover border-strong, focus/open border-focus + focus ring,
 * invalid border-danger (+ danger ring), disabled bg-muted.
 */
export const fieldClass = [
  'group/combo relative box-border flex w-full min-w-0 cursor-text items-center gap-2 rounded-md border border-default bg-bg-raised px-3 text-fg-default shadow-sm',
  'hover:border-strong',
  'focus-within:border-focus focus-within:shadow-focus data-[open]:border-focus data-[open]:hover:border-focus',
  'data-[invalid]:border-danger data-[invalid]:shadow-[0_0_0_3px_color-mix(in_srgb,var(--border-danger)_20%,transparent)] data-[invalid]:hover:border-danger data-[invalid]:focus-within:border-danger data-[invalid]:data-[open]:border-danger data-[invalid]:focus-within:shadow-focus',
  'data-[invalid]:motion-safe:animate-[ds-error-shake_var(--duration-shake,400ms)_var(--ease-standard)_1_both]',
  'data-[disabled]:cursor-not-allowed data-[disabled]:border-transparent data-[disabled]:bg-bg-muted data-[disabled]:text-fg-muted data-[disabled]:shadow-none data-[disabled]:hover:border-transparent',
  'data-[loading]:cursor-wait',
].join(' ');

/** Static previews of the live states (design-system page). */
export const previewStateClass = {
  focus: 'border-focus shadow-focus',
  hover: 'border-strong',
} as const;

export const fieldSizeClass: Record<DropdownSize, string> = {
  sm: 'h-control-sm text-body-base [--combo-icon:var(--size-icon-sm)]',
  md: 'h-control-md text-body-base [--combo-icon:var(--size-icon-md)]',
  lg: 'h-control-lg px-4 text-body-lg [--combo-icon:var(--size-icon-md)]',
  xl: 'h-control-lg px-4 text-body-lg [--combo-icon:var(--size-icon-md)]',
};

/** Multiple: the field grows with its chips instead of holding a fixed height. */
export const fieldMultipleSizeClass: Record<DropdownSize, string> = {
  sm: 'min-h-control-sm py-1 text-body-base [--combo-icon:var(--size-icon-sm)]',
  md: 'min-h-control-md py-1 text-body-base [--combo-icon:var(--size-icon-md)]',
  lg: 'min-h-control-lg px-4 py-1.5 text-body-lg [--combo-icon:var(--size-icon-md)]',
  xl: 'min-h-control-lg px-4 py-1.5 text-body-lg [--combo-icon:var(--size-icon-md)]',
};

export const fieldMultipleClass = 'h-auto items-start';

export const searchIconClass =
  'flex shrink-0 items-center text-fg-secondary group-data-[disabled]/combo:text-fg-muted [&_svg]:size-(--combo-icon)';

export const innerClass = 'flex min-w-0 flex-1 flex-wrap items-center gap-1';

export const inputClass =
  'h-full min-w-12 flex-1 appearance-none bg-transparent p-0 [border:0] text-inherit outline-none placeholder:text-fg-secondary placeholder:opacity-100 disabled:cursor-not-allowed disabled:placeholder:text-fg-muted';

export const inputMultipleClass = 'min-h-control-sm py-1 basis-24';

export const caretClass =
  'flex shrink-0 items-center text-fg-secondary group-data-[disabled]/combo:text-fg-muted [&_svg]:size-(--combo-icon)';

export const caretMultipleClass = 'mt-2';

export const emptyClass = 'flex w-full items-center justify-center px-3 py-4';

export const loadingRowClass = 'flex w-full items-center px-3 py-3 text-fg-secondary';

export const rootClass = 'relative flex w-full min-w-0 flex-col';

export const createRowClass = 'text-fg-default';
