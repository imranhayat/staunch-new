import { scrollbarClass } from '@/shared/lib/scrollbar';

import type { TabsSize, TabsVariant } from './types';

/**
 * The DS draws a tab from two private properties on the element: `--_ov` (state overlay, drawn as a
 * gradient layer so it can transition) and `--_h`. Underline tabs reuse the same cascade and then
 * override fill, shadow, padding and weight.
 */
const tabBaseClass = [
  'relative inline-flex flex-none cursor-pointer items-center gap-2 border-0 font-body text-label-base font-medium whitespace-nowrap outline-none select-none',
  '[--_ov:transparent] [--_h:var(--size-control-md)]',
  'h-(--_h) px-4 text-fg-secondary',
  '[background-image:linear-gradient(var(--_ov),var(--_ov))]',
  String.raw`[transition:--\_ov_var(--duration-fast)_var(--ease-standard)]`,
  'hover:[--_ov:var(--state-hover)] active:[--_ov:var(--state-pressed)]',
  'disabled:cursor-not-allowed disabled:[--_ov:transparent]',
  'aria-disabled:cursor-not-allowed aria-disabled:[--_ov:transparent]',
].join(' ');

const pillClass = [
  'hover:text-fg-default active:text-fg-default',
  'disabled:text-fg-muted aria-disabled:text-fg-muted',
  'rounded-full bg-bg-surface [box-shadow:inset_0_0_0_var(--border-width)_var(--border-subtle)]',
  'focus-visible:[box-shadow:inset_0_0_0_var(--border-width)_var(--border-focus),var(--shadow-focus)]',
  'data-selected:bg-bg-primary data-selected:text-fg-on-primary data-selected:[box-shadow:none]',
  'data-selected:[background-image:linear-gradient(var(--_ov),var(--_ov)),linear-gradient(180deg,var(--gradient-primary-top),var(--bg-primary))]',
  'data-selected:hover:text-fg-on-primary data-selected:active:text-fg-on-primary',
  'data-selected:focus-visible:[box-shadow:inset_0_0_0_var(--border-width)_var(--border-focus),var(--shadow-focus)]',
].join(' ');

const underlineClass = [
  'disabled:text-fg-secondary aria-disabled:text-fg-secondary',
  // Box-less: no radius, no fill and no hover or pressed wash; hover only darkens the label, pressing scales it.
  'isolate h-auto rounded-none bg-transparent py-2 px-5 font-regular text-fg-tertiary [box-shadow:none]',
  'hover:[--_ov:transparent] active:[--_ov:transparent] hover:text-fg-default active:text-fg-default active:scale-[.96]',
  'focus-visible:[box-shadow:var(--shadow-focus)]',
  'data-selected:bg-transparent data-selected:[background-image:none] data-selected:font-medium data-selected:text-fg-accent',
  'data-selected:hover:text-fg-accent data-selected:active:text-fg-accent',
  'data-selected:[box-shadow:none] data-selected:focus-visible:[box-shadow:none]',
  "data-selected:after:absolute data-selected:after:inset-x-0 data-selected:after:bottom-[calc((var(--space-12)_+_var(--border-width))_*_-1)] data-selected:after:h-0.5 data-selected:after:bg-fg-accent data-selected:after:content-['']",
].join(' ');

export const itemVariantClass: Record<TabsVariant, string> = {
  pill: [tabBaseClass, pillClass].join(' '),
  underline: [tabBaseClass, underlineClass].join(' '),
};

export const itemSizeClass: Record<TabsVariant, Record<TabsSize, string>> = {
  pill: { default: '', sm: '[--_h:var(--size-control-sm)] px-3 text-label-sm' },
  underline: { default: '', sm: 'text-label-sm' },
};

export const itemFillClass = 'min-w-0 flex-1 justify-center';

export const itemPreviewClass = 'pointer-events-none';
export const itemPreviewHoverClass = '[--_ov:var(--state-hover)] text-fg-default';
/** A pinned hover on underline tabs: the label darkens, there is no wash. */
export const itemPreviewUnderlineHoverClass = 'text-fg-default';

export const itemIconClass = 'flex size-icon-md shrink-0 items-center [&>svg]:size-full';

const rootBaseClass = `flex overflow-x-auto overflow-y-hidden ${scrollbarClass}`;

export const rootVariantClass: Record<TabsVariant, string> = {
  pill: `${rootBaseClass} -m-1 gap-2 p-1`,
  // The indicator sits on the baseline, so the baseline is an inset line inside the scroll box (a border
  // would clip it) and the box keeps `overflow-x-auto` like before the Design System port.
  underline: `${rootBaseClass} -mt-1 gap-1 pt-1 pb-[calc(var(--space-12)_+_var(--border-width))] [box-shadow:inset_0_calc(var(--border-width)_*_-1)_0_0_var(--border-subtle)]`,
};

export const rootFullWidthClass = 'w-full';

export const hiddenInputClass = 'hidden';
