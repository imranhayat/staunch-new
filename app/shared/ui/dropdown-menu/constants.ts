import { scrollbarClass } from '@/shared/lib/scrollbar';
import {
  popupMotionClass,
  popupRowClass,
  popupRowIconClass,
  popupSurfaceClass,
} from '@/shared/ui/popover/constants';

/** `min-w-50` is the DS menu's private `--_min` (200px). */
export const menuContentClass = [
  'z-[calc(var(--z-modal)+1)] min-w-50 overflow-x-hidden overflow-y-auto',
  popupSurfaceClass,
  popupMotionClass,
  scrollbarClass,
].join(' ');

/**
 * One row: 40px, `rounded-row`, black 14/500 text and a 20px violet icon (`popupRowClass`). The overlay is the
 * private `--_ov` the DS transitions (registered in `ds-motion.css`). Radix marks the hovered or arrow-keyed
 * row `data-highlighted`, which reads like the hover.
 */
export const menuItemClass = [
  'group/menu-item relative flex h-control-sm w-full cursor-pointer items-center text-left whitespace-nowrap outline-none select-none',
  popupRowClass,
  '[--_ov:transparent] [background-image:linear-gradient(var(--_ov),var(--_ov))]',
  String.raw`[transition:--\_ov_var(--duration-fast)_var(--ease-standard)]`,
  'hover:[--_ov:var(--state-hover)] active:[--_ov:var(--state-pressed)]',
  'data-highlighted:[--_ov:var(--state-hover)] data-highlighted:active:[--_ov:var(--state-pressed)]',
  'focus-visible:not-hover:[box-shadow:inset_0_0_0_var(--border-width)_var(--border-focus),var(--shadow-focus)]',
  popupRowIconClass,
  '[&_svg]:pointer-events-none',
  'data-[variant=destructive]:text-fg-danger data-[variant=destructive]:[&_svg]:text-fg-danger',
  'data-disabled:cursor-not-allowed data-disabled:text-fg-muted data-disabled:[--_ov:transparent] data-disabled:hover:[--_ov:transparent] data-disabled:data-highlighted:[--_ov:transparent] data-disabled:[&_svg]:text-fg-muted',
  'data-inset:ps-7',
].join(' ');

export const menuIndicatorClass =
  'pointer-events-none ms-auto flex items-center text-fg-default [&_svg]:size-icon-sm! [&_svg]:text-fg-default! group-data-disabled/menu-item:[&_svg]:text-fg-muted!';

export const menuLabelClass =
  'px-2 pt-2 pb-1 text-overline font-semibold text-fg-secondary data-inset:ps-7';

export const menuSeparatorClass = 'mx-2 my-1 h-px bg-(color:--border-subtle)';

export const menuShortcutClass =
  'ms-auto text-body-sm font-regular text-fg-secondary group-hover/menu-item:text-fg-default group-data-highlighted/menu-item:text-fg-default group-data-disabled/menu-item:text-fg-muted';

/** The sub-menu chevron: a 16px secondary glyph, not a 20px violet row icon. */
export const menuSubChevronClass = 'ms-auto size-icon-sm! text-fg-secondary!';
