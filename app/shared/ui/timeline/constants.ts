import type { TimelineBarState, TimelineState, TimelineTone, TimelineVariant } from './types';

export const listClass: Record<TimelineVariant, string> = {
  steps: 'relative m-0 flex list-none flex-col gap-4 p-0',
  rows: [
    'relative m-0 flex list-none flex-col gap-1 p-0',
    'before:pointer-events-none before:absolute before:top-0 before:bottom-6 before:left-3.5 before:w-[1.5px] before:bg-(--border-default) before:content-[""]',
  ].join(' '),
};

export const itemClass: Record<TimelineVariant, string> = {
  steps: [
    'relative flex gap-3',
    'not-last:before:absolute not-last:before:top-5 not-last:before:-bottom-4 not-last:before:left-1.75 not-last:before:w-0.5 not-last:before:bg-(--border-subtle) not-last:before:content-[""]',
    'data-[state=done]:not-last:before:bg-dot-success',
  ].join(' '),
  rows: 'relative flex items-center gap-3 rounded-md py-2 pr-3',
};

export const rowToneClass: Record<TimelineTone, string> = {
  neutral: '',
  brand: '-ml-3 pl-3 bg-[color-mix(in_srgb,var(--bg-primary)_6%,var(--bg-surface))]',
  warning: '-ml-3 pl-3 bg-[color-mix(in_srgb,var(--fg-warning)_8%,var(--bg-surface))]',
  danger: '-ml-3 pl-3 bg-[color-mix(in_srgb,var(--fg-danger)_7%,var(--bg-surface))]',
};

export const stepsMarkerClass = [
  'mt-0.5 box-border grid size-4 shrink-0 place-items-center rounded-full border-2 border-default bg-bg-surface text-fg-on-primary',
  '[&_svg]:block [&_svg]:size-2.5 [&_svg]:stroke-3',
].join(' ');

export const stepsMarkerStateClass: Record<TimelineState, string> = {
  done: 'border-dot-success bg-dot-success',
  current: 'border-fg-accent bg-bg-surface ring-3 ring-fg-accent/18',
  upcoming: '',
};

export const rowsMarkerClass =
  'relative z-1 grid size-7 shrink-0 place-items-center rounded-full bg-bg-surface [&_svg]:size-4.5';

export const rowsMarkerToneClass: Record<TimelineTone, string> = {
  neutral: 'text-fg-secondary',
  brand: 'text-bg-primary',
  warning: 'text-fg-warning',
  danger: 'text-fg-danger',
};

export const rowsMarkerStateClass: Record<TimelineState, string> = {
  done: 'text-fg-success',
  current: '',
  upcoming: '',
};

export const rowsMarkerTintedClass = 'bg-transparent';

export const idleMarkerClass =
  'after:size-3.5 after:rounded-full after:border-dashed after:border-strong after:border-[1.5px] after:content-[""]';

export const bodyClass = 'flex min-w-0 flex-1 flex-col';

export const stepsBodyClass = 'min-w-0 flex-1 text-body-base';

export const titleClass: Record<TimelineVariant, string> = {
  steps:
    'block text-label-base font-medium text-fg-default data-[state=upcoming]:text-fg-secondary',
  rows: 'text-label-base font-medium text-fg-default data-[tone=danger]:text-fg-danger',
};

export const metaClass = 'text-body-sm text-fg-secondary';

export const rowsMetaClass = 'truncate text-body-sm text-fg-secondary';

export const actionsClass = 'flex shrink-0 items-center gap-2';

export const nestedClass = 'mt-3';

export const barClass = 'flex h-3 gap-1';

export const barSegmentClass = 'min-w-0 rounded-full';

export const barStateClass: Record<TimelineBarState, string> = {
  done: 'bg-dot-success',
  current: 'bg-fg-accent',
  waiting: 'bg-dot-warning',
};
