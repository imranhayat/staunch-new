import { scrollbarClass } from '@/shared/lib/scrollbar';

import type { DialogMediaVariant, DialogSize, DialogType } from './types';

export const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'textarea:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

/**
 * The scrim. A dialog with a header sits on the frosted backdrop (`charcoal-950` 16% and a 16px blur, DS
 * Open decision 57: written as values there, not tokens); the bottom sheet keeps a light wash (6%, no blur,
 * Open decision 58). `max-sm` turns every dialog into a bottom sheet.
 */
export const portalClass = [
  'pointer-events-auto fixed inset-0 z-(--z-modal) grid place-items-center p-4',
  '[background:color-mix(in_srgb,var(--color-neutral-2050)_16%,transparent)] backdrop-blur-(--space-16)',
  'data-[variant=bottom-sheet]:[place-items:end_center] data-[variant=bottom-sheet]:p-0 data-[variant=bottom-sheet]:[background:color-mix(in_srgb,var(--color-neutral-2050)_6%,transparent)] data-[variant=bottom-sheet]:[backdrop-filter:none]',
  'has-data-[size=full]:place-items-stretch has-data-[size=full]:p-6',
  'max-sm:[place-items:end_center] max-sm:p-0 max-sm:has-data-[size=full]:p-0',
].join(' ');

export const overlayClass = 'absolute inset-0 z-0';

/**
 * The header band is one purple gradient for every type (the design file draws the same band on info, success,
 * warning and danger); the type only changes the icon colour `--_tone`. The band stops are the design's literals
 * and are not tokens yet.
 */
export const contentClass = [
  'group/dialog-content relative z-10 flex max-h-full w-full flex-col overflow-hidden rounded-xl border-0 bg-bg-elevated text-fg-default outline-none',
  '[box-shadow:0_var(--space-24)_var(--space-64)_color-mix(in_srgb,var(--fg-default)_12%,transparent)]',
  'max-sm:max-h-[90%] max-sm:max-w-none max-sm:rounded-b-none',
  String.raw`[--_tone:var(--fg-primary)] [--_band:linear-gradient(120deg,var(--color-primary-light),var(--color-accent-100),var(--color-info-400),var(--color-primary-300),var(--color-accent-100),var(--color-primary-light))]`,
  'data-[type=info]:[--_tone:var(--fg-default)] data-[type=success]:[--_tone:var(--fg-success)] data-[type=warning]:[--_tone:var(--fg-warning)] data-[type=danger]:[--_tone:var(--fg-danger)]',
  'has-[[data-slot=dialog-header]_[data-slot=dialog-media][data-tone=success]]:[--_tone:var(--fg-success)] has-[[data-slot=dialog-header]_[data-slot=dialog-media][data-tone=warning]]:[--_tone:var(--fg-warning)] has-[[data-slot=dialog-header]_[data-slot=dialog-media][data-tone=danger]]:[--_tone:var(--fg-danger)]',
  'data-[variant=bottom-sheet]:max-w-176 data-[variant=bottom-sheet]:rounded-t-2xl data-[variant=bottom-sheet]:rounded-b-none',
  'data-[variant=bottom-sheet]:[box-shadow:0_calc(var(--space-8)*-1)_var(--space-48)_color-mix(in_srgb,var(--fg-default)_14%,transparent),0_0_0_var(--border-width)_var(--border-subtle)]',
  "data-[variant=bottom-sheet]:before:absolute data-[variant=bottom-sheet]:before:top-2 data-[variant=bottom-sheet]:before:left-1/2 data-[variant=bottom-sheet]:before:z-2 data-[variant=bottom-sheet]:before:h-1 data-[variant=bottom-sheet]:before:w-10 data-[variant=bottom-sheet]:before:-translate-x-1/2 data-[variant=bottom-sheet]:before:rounded-full data-[variant=bottom-sheet]:before:bg-[color-mix(in_srgb,var(--fg-default)_18%,transparent)] data-[variant=bottom-sheet]:before:content-['']",
].join(' ');

/** The dialog corner (24). Kept out of `contentClass` because the drawer reuses that and keeps its 20. */
export const dialogRadiusClass = 'rounded-2xl';

export const contentSizeClass: Record<DialogSize, string> = {
  sm: 'max-w-100',
  md: 'max-w-120',
  lg: 'max-w-160',
  xl: 'max-w-220',
  full: 'h-full max-w-none',
};

export const DIALOG_TYPES = [
  'info',
  'success',
  'warning',
  'danger',
  'plain',
] as const satisfies readonly DialogType[];

/** The close button: a frosted ghost at the top right (`.panel-close` in a dialog). */
export const closeButtonClass = [
  String.raw`absolute top-3 right-3 z-10 [background-image:none] [--_bg:color-mix(in_srgb,var(--bg-surface)_55%,transparent)] backdrop-blur-(--space-8) in-data-[slot=dialog-content]:[--_h:var(--size-control-sm)] in-data-[slot=dialog-content]:text-body-sm`,
  'group-data-[variant=bottom-sheet]/dialog-content:top-4 group-data-[variant=bottom-sheet]/dialog-content:right-4',
].join(' ');

/** The header carries the tinted band: a blurred gradient strip along the top edge that fades out. */
export const headerClass = [
  'relative isolate flex shrink-0 items-center gap-4 overflow-hidden px-6 pt-8 pb-2',
  "before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:-z-2 before:h-11 before:-translate-y-3.5 before:scale-x-110 before:bg-size-[300%_300%] before:opacity-90 before:blur-md before:content-['']",
  String.raw`before:[background-image:var(--\_band)] before:[mask-image:linear-gradient(180deg,#000_30%,transparent_100%)]`,
  String.raw`before:animate-[\_mDrift_16s_ease-in-out_infinite] before:motion-reduce:animate-none`,
  'group-data-[type=plain]/dialog-content:before:hidden',
  'group-data-[slot=drawer-content]/drawer-content:items-start group-data-[slot=drawer-content]/drawer-content:gap-3 group-data-[slot=drawer-content]/drawer-content:pt-6',
  'group-data-[variant=bottom-sheet]/dialog-content:flex-col group-data-[variant=bottom-sheet]/dialog-content:items-start',
].join(' ');

export const headerTextClass = 'flex min-w-0 flex-1 flex-col gap-1 pe-8';

export const titleClass = 'text-heading-sm font-semibold text-fg-default';

export const descriptionClass = 'text-body-base font-regular text-fg-secondary';

export const bodyClass = [
  'flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-6 py-4 max-sm:px-4',
  '[[data-slot=dialog-header]:not(:has([data-slot=dialog-description]))+&]:pt-3',
  scrollbarClass,
].join(' ');

export const footerClass =
  'flex shrink-0 items-center justify-end gap-2 px-6 pt-4 pb-6 max-sm:p-4 max-sm:*:data-[slot=button]:flex-1';

export const footerDrawerClass =
  'group-data-[slot=drawer-content]/drawer-content:border-t group-data-[slot=drawer-content]/drawer-content:border-subtle group-data-[slot=drawer-content]/drawer-content:pb-4';

export const footerDefaultClass = footerDrawerClass;

export const footerStickyClass = 'border-t border-subtle bg-bg-canvas';

export const footerActionsClass = 'flex items-center gap-2';

const tileClass =
  'in-data-[slot=dialog-content]:size-12 in-data-[slot=dialog-content]:overflow-visible in-data-[slot=dialog-content]:bg-transparent in-data-[slot=dialog-content]:rounded-xl in-data-[slot=dialog-content]:[background-image:linear-gradient(135deg,var(--bg-surface)_30%,var(--bg-muted))] in-data-[slot=dialog-content]:text-(color:--_tone) in-data-[slot=dialog-content]:shadow-[0_var(--space-8)_var(--space-20)_color-mix(in_srgb,var(--fg-default)_10%,transparent),0_0_0_var(--border-width)_color-mix(in_srgb,var(--fg-default)_6%,transparent)] in-data-[slot=dialog-content]:[&_svg]:size-icon-lg';

/** Danger tiles shade toward the solid danger colour. */
const dangerTileClass =
  'in-data-[type=danger]:in-data-[slot=dialog-content]:[background-image:linear-gradient(135deg,color-mix(in_srgb,var(--bg-danger)_12%,var(--bg-surface)),var(--bg-surface)_75%)] in-data-[type=danger]:in-data-[slot=dialog-content]:text-bg-danger data-[tone=danger]:in-data-[slot=dialog-content]:[background-image:linear-gradient(135deg,color-mix(in_srgb,var(--bg-danger)_12%,var(--bg-surface)),var(--bg-surface)_75%)] data-[tone=danger]:in-data-[slot=dialog-content]:text-bg-danger';

export const mediaClass: Record<DialogMediaVariant, string> = {
  icon: `grid size-control-md shrink-0 place-items-center overflow-clip rounded-md bg-bg-muted text-fg-default [&_svg]:size-icon-md ${tileClass} ${dangerTileClass}`,
  avatar: 'size-12 shrink-0 overflow-clip rounded-full [&_img]:size-full [&_img]:object-cover',
  banner: 'w-full overflow-clip rounded-lg [&_img]:block [&_img]:size-full [&_img]:object-cover',
};

export const mediaToneClass: Record<string, string> = {
  danger: 'bg-bg-danger-subtle text-fg-danger',
  info: 'bg-bg-info-subtle text-fg-info',
  success: 'bg-bg-success-subtle text-fg-success',
  warning: 'bg-bg-warning-subtle text-fg-warning',
};
