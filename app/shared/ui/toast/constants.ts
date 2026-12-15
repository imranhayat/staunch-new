import type { CSSProperties } from 'react';

import { getButtonClassName } from '@/shared/ui/button/utils';

import type { ToastPosition } from './types';

export const TOAST_POSITIONS = [
  'top-left',
  'top-center',
  'top-right',
  'bottom-left',
  'bottom-center',
  'bottom-right',
] as const satisfies readonly ToastPosition[];

export const toasterClass = 'toaster group';

/** `--width` is the toast's private 400px (`--_w`); Sonner reads it for stacking and the toast width. */
export const toasterStyle = {
  '--width': '400px',
  // Sonner's own dark theme (theme="system") paints its close button and text from these; the DS tokens already switch with the app theme.
  '--normal-bg': 'transparent',
  '--normal-bg-hover': 'transparent',
  '--normal-border': 'transparent',
  '--normal-border-hover': 'transparent',
  '--normal-text': 'var(--fg-inverse)',
  fontFamily: 'var(--font-sans)',
} as CSSProperties;

/**
 * Sonner renders `[data-sonner-toast]` with its own look unless `unstyled` is set, so the DS toast is drawn
 * here: a three-column grid (icon tile, content, dismiss) with the action row under the content. The toast is
 * the inverse surface; the icon tile is tinted by the private `--_tile` and `--_glyph` (a success toast tints it
 * green, every other tone a soft white).
 */
const actionClass = [
  getButtonClassName({ block: false, busy: false, size: 'sm', variant: 'secondary' }),
  'col-start-2 row-start-2 mt-1.5 mb-0.5 justify-self-start',
].join(' ');

const cancelClass = [
  getButtonClassName({ block: false, busy: false, size: 'sm', variant: 'ghost' }),
  'col-start-2 row-start-3 mt-1.5 mb-0.5 justify-self-start',
].join(' ');

export const toastClassNames = {
  toast: [
    'grid w-[min(100%,var(--width))] grid-cols-[auto_1fr_auto] items-start rounded-lg border-0 bg-bg-inverse py-3.5 pr-3 pl-3.5 text-body-base font-regular text-fg-inverse shadow-none',
    '[--_tile:color-mix(in_srgb,var(--fg-inverse)_12%,transparent)] [--_glyph:var(--fg-inverse)]',
    'data-[type=success]:[--_tile:color-mix(in_srgb,var(--dot-success)_22%,transparent)] data-[type=success]:[--_glyph:var(--color-success-250)] data-[type=success]:dark:[--_glyph:var(--color-success-strong)]',
    'data-[expanded=false]:data-[front=false]:*:opacity-0',
  ].join(' '),
  icon: 'col-start-1 row-start-1 me-3 flex size-8 shrink-0 items-center justify-center rounded-md bg-(color:--_tile) text-(color:--_glyph) [&>svg]:size-4.5',
  content: 'col-start-2 row-start-1 flex min-w-0 flex-col',
  title: 'text-body-base font-medium text-fg-inverse',
  description:
    'mt-0.5 text-body-base font-regular text-[color-mix(in_srgb,var(--fg-inverse)_80%,transparent)]!',
  actionButton: actionClass,
  cancelButton: cancelClass,
  closeButton: [
    getButtonClassName({ block: false, busy: false, size: 'icon-sm', variant: 'ghost' }),
    'col-start-3 row-span-2 row-start-1 ms-3',
    '[--_fg:color-mix(in_srgb,var(--fg-inverse)_80%,transparent)]! hover:[--_ov:color-mix(in_srgb,var(--fg-inverse)_10%,transparent)]! active:[--_ov:color-mix(in_srgb,var(--fg-inverse)_18%,transparent)]!',
  ].join(' '),
};
