import type { SheetSize } from './types';

export const overlayClass = [
  'fixed inset-0 z-(--z-modal) bg-bg-scrim duration-200',
  'data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0 motion-reduce:animate-none',
].join(' ');

/**
 * The side panel floats 16px in from every edge with all four corners at `radius-xl`; it is never flush to
 * the edge. Under 640px it becomes a bottom sheet, flush to the bottom with only the top corners rounded.
 */
export const contentClass = [
  'fixed z-(--z-modal) flex flex-col overflow-hidden rounded-xl border border-subtle bg-bg-elevated text-fg-default shadow-popup duration-200 ease-in-out',
  'data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0 motion-reduce:animate-none',
  'max-sm:inset-x-0 max-sm:inset-y-auto max-sm:bottom-0 max-sm:h-auto max-sm:max-h-[90%] max-sm:w-full max-sm:max-w-none max-sm:rounded-b-none max-sm:border-x-0 max-sm:border-b-0',
].join(' ');

export const contentSideClass = {
  bottom:
    'inset-x-4 bottom-4 h-auto data-open:slide-in-from-bottom-10 data-closed:slide-out-to-bottom-10',
  left: 'inset-y-4 left-4 h-auto w-full data-open:slide-in-from-left-10 data-closed:slide-out-to-left-10',
  right:
    'inset-y-4 right-4 h-auto w-full data-open:slide-in-from-right-10 data-closed:slide-out-to-right-10',
  top: 'inset-x-4 top-4 h-auto data-open:slide-in-from-top-10 data-closed:slide-out-to-top-10',
} as const;

export const contentSizeClass: Record<SheetSize, string> = {
  md: 'max-w-105',
  lg: 'max-w-140',
  xl: 'max-w-240',
  w520: 'max-w-130',
  w800: 'max-w-200',
  w1120: 'max-w-280',
};

export const headerClass = [
  'flex flex-wrap items-start gap-x-3 gap-y-1 px-6 pt-6 max-sm:px-4 max-sm:pt-4',
  '*:data-[slot=sheet-title]:w-full *:data-[slot=sheet-description]:w-full',
].join(' ');

export const closeButtonClass = 'absolute top-5 right-4 z-10';

/** The rail floats beside the panel, 16px away, top aligned; the panel itself floats 16px from the edge. */
export const closeRailClass = 'absolute top-0 flex flex-col gap-2 max-sm:hidden';

export const closeRailSideClass = {
  left: 'left-full ml-4',
  right: 'right-full mr-4',
} as const;

export const closeRailButtonClass = 'rounded-full';
