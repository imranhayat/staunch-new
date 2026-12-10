import { scrollbarClass } from '@/shared/lib/scrollbar';

import type { SegmentedSize } from './types';

/** Track: `--_h` is the track height, `--_icon` the icon edge; segments are 8px shorter than the track. */
export const rootClass = [
  'relative isolate inline-flex max-w-full items-center gap-0.5 overflow-x-auto overscroll-x-contain rounded-full p-1',
  scrollbarClass,
  '[--_h:var(--size-control-md)] [--_icon:var(--size-icon-md)]',
  '[background:linear-gradient(180deg,var(--gradient-track-top),var(--gradient-track-bottom))]',
  '[box-shadow:inset_0_0_0_var(--border-width)_var(--border-track)]',
].join(' ');

export const rootSizeClass: Record<SegmentedSize, string> = {
  sm: '[--_h:var(--size-control-sm)] [--_icon:var(--size-icon-sm)]',
  default: '',
  lg: '[--_h:var(--size-control-lg)]',
};

export const rootBlockClass = 'flex';

export const itemClass = [
  'relative z-0 data-selected:z-1 inline-flex flex-none cursor-pointer items-center justify-center gap-2 border-0 font-body font-medium whitespace-nowrap outline-none select-none',
  '[--_ov:transparent] [--_seg:calc(var(--_h)_-_var(--space-8))]',
  'h-(--_seg) min-w-(--_seg) rounded-full bg-transparent px-4 text-label-base text-fg-secondary',
  '[background-image:linear-gradient(var(--_ov),var(--_ov))]',
  String.raw`[transition:--\_ov_var(--duration-fast)_var(--ease-standard)]`,
  '[&>svg]:size-(--_icon)',
  'hover:[--_ov:var(--state-hover)] hover:text-fg-default',
  'active:[--_ov:var(--state-pressed)] active:text-fg-default',
  'focus-visible:[box-shadow:inset_0_0_0_var(--border-width)_var(--border-focus),var(--shadow-focus)]',
  'data-selected:bg-bg-surface data-selected:text-fg-default data-selected:shadow-md',
  'data-selected:focus-visible:[box-shadow:inset_0_0_0_var(--border-width)_var(--border-focus),var(--shadow-focus)]',
  'disabled:cursor-not-allowed disabled:[--_ov:transparent] disabled:text-fg-muted',
  'data-selected:disabled:text-fg-muted data-selected:disabled:[box-shadow:none]',
].join(' ');

export const itemSizeClass: Record<SegmentedSize, string> = {
  sm: 'px-2 text-label-sm',
  default: '',
  lg: 'text-label-lg',
};

export const itemIconClass =
  'flex size-(--_icon) shrink-0 items-center overflow-clip [&_svg]:block [&_svg]:size-full [&_svg]:shrink-0';

export const itemBlockClass = 'flex-[1_1_0]';
export const itemIconOnlyClass = 'w-(--_seg) flex-none p-0';

export const itemPreviewClass = 'pointer-events-none';
export const itemPreviewHoverClass = '[--_ov:var(--state-hover)] text-fg-default';

export const hiddenInputClass = 'hidden';
