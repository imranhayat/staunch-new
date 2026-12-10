/**
 * The pop-up look every floating panel shares (menu, listbox, popover, command, hover card): opaque
 * `bg-bg-elevated` (white; the design file never frosts a pop-up), `rounded-popup` (14), `shadow-popup`,
 * 6px inside.
 */
export const popupSurfaceClass =
  'rounded-popup border-0 bg-bg-elevated p-1.5 text-fg-default shadow-popup';

/** The surface without a radius, for the popover, which the design draws at `rounded-lg` (16) not 14. */
const popupSurfaceBaseClass = 'border-0 bg-bg-elevated p-1.5 text-fg-default shadow-popup';

/**
 * One row of any pop-up list (menu item, listbox option, popover option, command item): 40px, `rounded-row`
 * (10), 10px side padding and gap, black 14/500 text, a 20px violet icon. `--border-focus` is the DS violet
 * (violet-500, violet-300 in dark mode); the design draws these icons in exactly that violet.
 */
export const popupRowClass =
  'min-h-control-md gap-2.5 rounded-row px-2.5 text-body-base font-medium text-fg-default';

export const popupRowIconClass =
  '[&_svg]:size-icon-md [&_svg]:shrink-0 [&_svg]:text-(--border-focus)';

export const popupMotionClass = [
  'duration-100 motion-reduce:animate-none motion-reduce:data-closed:animate-none motion-reduce:data-open:animate-none',
  'data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95',
  'data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2',
].join(' ');

/** `w-80` / `max-w-90` are the DS popover's 320px and 360px. */
export const popoverContentClass = [
  'z-[calc(var(--z-modal)+1)] flex w-80 max-w-90 flex-col text-body-base font-regular outline-hidden',
  popupSurfaceBaseClass,
  'rounded-lg',
  popupMotionClass,
].join(' ');

export const popoverHeadClass =
  'flex min-h-11 items-center justify-between gap-2 py-1.5 pr-1.5 pl-2.5 text-label-base font-medium';

export const popoverSectionClass =
  'flex flex-col gap-0.5 py-1 not-first:border-t not-first:border-subtle';

export const popoverLabelClass = 'px-2.5 pt-1.5 pb-1 text-label-sm font-medium text-fg-tertiary';

export const popoverFootClass = 'flex justify-end gap-2 border-t border-subtle px-1 pt-2 pb-0.5';

/** A row of a pop-up list (`.dropdown-option`): 40px, black medium text, violet 20px icons. */
export const popoverOptionClass = [
  'flex w-full cursor-pointer items-center border-0 bg-transparent text-left outline-none',
  popupRowClass,
  popupRowIconClass,
  'hover:bg-state-hover',
  'disabled:cursor-not-allowed disabled:text-fg-muted disabled:hover:bg-transparent disabled:hover:text-fg-muted disabled:[&_svg]:text-fg-muted',
].join(' ');
