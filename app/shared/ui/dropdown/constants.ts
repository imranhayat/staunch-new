import { scrollbarClass } from '@/shared/lib/scrollbar';
import { popupRowClass } from '@/shared/ui/popover/constants';

import type { DropdownItemSize, DropdownSize } from './types';

export const rootClass = 'relative flex w-full min-w-0 flex-col';

/**
 * The DS select is one box: border, fill and a trailing chevron. The border colour, the focus ring and
 * the invalid shake follow `.select` and `.select-btn` in bundle.css.
 */
export const triggerClass = [
  'group/dropdown relative box-border flex w-full min-w-0 cursor-pointer items-center gap-2 rounded-md border border-default bg-bg-raised text-left font-body text-fg-default shadow-sm outline-none',
  String.raw`[transition:--\_ov_var(--duration-fast)_var(--ease-standard)]`,
  'hover:border-strong',
  'data-[open]:border-focus data-[open]:bg-bg-primary-hover data-[open]:shadow-focus data-[open]:hover:border-focus',
  'focus:border-focus focus:shadow-focus',
  'disabled:cursor-not-allowed disabled:border-transparent disabled:bg-bg-muted disabled:text-fg-muted disabled:shadow-none disabled:hover:border-transparent disabled:focus:border-transparent',
  'data-[placeholder]:text-fg-secondary data-[placeholder]:disabled:text-fg-muted',
  'data-[loading]:cursor-wait',
  'data-[invalid]:border-danger data-[invalid]:shadow-[0_0_0_3px_color-mix(in_srgb,var(--border-danger)_20%,transparent)] data-[invalid]:focus:shadow-focus data-[invalid]:hover:border-danger data-[invalid]:focus:border-danger data-[invalid]:data-[open]:border-danger',
  'data-[invalid]:motion-safe:animate-[ds-error-shake_var(--duration-shake,400ms)_var(--ease-standard)_1_both]',
].join(' ');

/** Static previews of the live trigger states (design-system page). */
export const previewStateClass = {
  focus: 'border-focus shadow-focus',
  hover: 'border-strong',
} as const;

export const triggerSizeClass: Record<DropdownSize, string> = {
  sm: 'h-control-sm ps-3 pe-2.5 text-body-base',
  md: 'h-control-md px-3 text-body-base',
  lg: 'h-control-lg px-4 text-body-lg',
  xl: 'h-control-lg px-4 text-body-lg',
};

export const triggerValueClass = 'min-w-0 flex-1 truncate';

export const triggerValueSizeClass: Record<DropdownSize, string> = {
  sm: '',
  md: '',
  lg: '',
  xl: '',
};

export const triggerPlaceholderClass = '';

export const triggerIconClass =
  'flex shrink-0 items-center justify-center text-fg-tertiary [&_svg]:pointer-events-none [&_svg]:shrink-0 group-disabled/dropdown:text-fg-muted group-data-[open]/dropdown:[&_svg]:rotate-180 [&_svg]:transition-transform [&_svg]:duration-fast [&_svg]:ease-standard motion-reduce:[&_svg]:transition-none';

export const triggerIconSizeClass: Record<DropdownSize, string> = {
  sm: '[&_svg]:size-icon-sm',
  md: '[&_svg]:size-icon-md',
  lg: '[&_svg]:size-icon-md',
  xl: '[&_svg]:size-icon-md',
};

/** `.listbox`: opaque pop-up; the list inside scrolls and carries the 4px padding. */
export const menuClass =
  'fixed z-[calc(var(--z-modal)+1)] flex max-h-70 flex-col overflow-hidden rounded-popup bg-bg-elevated text-fg-default shadow-popup';

/** In-place menu: replaces `fixed`, the DS opens under the field with a 4px gap. */
export const menuInlineClass = 'absolute top-[calc(100%+var(--space-4))] left-0';

export const menuListClass = [
  'flex min-h-0 w-full flex-1 flex-col overflow-x-hidden overflow-y-auto p-1.5',
  scrollbarClass,
].join(' ');

/** `.option`: hover, pressed and the keyboard-active row share the overlay colour. */
export const itemClass = [
  'group/option relative flex w-full shrink-0 cursor-pointer items-center py-1 text-left font-body outline-none',
  popupRowClass,
  '[--_ov:transparent] [background-image:linear-gradient(var(--_ov),var(--_ov))]',
  String.raw`[transition:--\_ov_var(--duration-fast)_var(--ease-standard)]`,
  '[&_svg]:size-icon-md [&_svg]:shrink-0 [&_svg:not([data-check])]:text-(--border-focus)',
].join(' ');

export const itemLiveClass = [
  'hover:[--_ov:var(--state-hover)] active:[--_ov:var(--state-pressed)]',
  'data-[highlighted]:[--_ov:var(--state-hover)] data-[highlighted]:active:[--_ov:var(--state-pressed)]',
  'focus-visible:[box-shadow:inset_0_0_0_var(--border-width)_var(--border-focus),var(--shadow-focus)]',
].join(' ');

export const itemPreviewHoverClass = '[--_ov:var(--state-hover)]';

export const itemDisabledClass = [
  'cursor-not-allowed text-fg-muted [--_ov:transparent] [&_svg:not([data-check])]:text-fg-muted',
  'hover:text-fg-muted hover:[--_ov:transparent] active:[--_ov:transparent]',
].join(' ');

export const itemTextClass = 'flex min-w-0 flex-1 flex-col';

export const itemDescClass =
  'font-body text-body-sm font-regular text-fg-secondary group-hover/option:text-fg-default group-active/option:text-fg-default group-data-[highlighted]/option:text-fg-default group-aria-disabled/option:text-fg-muted';

/** Kept for `phone-input`, which builds its own rows from these. */
export const itemLegacyTextClass =
  'flex min-w-0 flex-1 flex-col items-start justify-center whitespace-nowrap px-1 py-0';

export const itemPrimaryVariant: Record<DropdownItemSize, 'body3'> = {
  lg: 'body3',
  sm: 'body3',
};

export const itemSupportingVariant: Record<DropdownItemSize, 'body3' | 'caption'> = {
  lg: 'body3',
  sm: 'caption',
};

export const itemLeftAdornmentClass =
  'flex size-icon-md shrink-0 items-center justify-center overflow-hidden text-(--border-focus) [&_svg]:block [&_svg]:size-icon-md [&_svg]:shrink-0';

export const itemRightAdornmentClass =
  'flex shrink-0 items-center justify-center leading-none [&_svg]:block [&_svg]:shrink-0';

export const itemCheckClass = 'ms-auto size-icon-sm! shrink-0 text-fg-default';

export const groupLabelClass =
  'px-2 pt-2 pb-1 font-body text-overline font-semibold text-fg-secondary';

export const separatorClass = 'my-1 h-(--border-width) bg-(--border-subtle)';

export const triggerSpinnerClass = 'animate-spin';

export const hiddenInputClass = 'hidden';

export const LOAD_MORE_THRESHOLD = 50;

export const MENU_OFFSET = 4;
export const MENU_VIEWPORT_PADDING = 8;
export const MENU_MAX_HEIGHT = 280;
