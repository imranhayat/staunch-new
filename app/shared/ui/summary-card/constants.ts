export const summaryCardClass =
  'flex flex-col rounded-xl border border-subtle bg-bg-surface px-5 py-4';

export const summaryHeadClass = 'mb-1 flex items-center justify-between gap-2';

export const summaryHeadTitleClass = 'm-0 text-label-lg font-medium';

export const summaryRowClass = [
  'flex items-center gap-3 border-t border-subtle py-3 first:border-t-0',
  '[[data-slot=summary-card-head]+&]:border-t-0',
  '[&>[data-slot=avatar]]:shrink-0 [&>[data-slot=badge]]:shrink-0 [&>[data-slot=button]]:shrink-0 [&>svg]:shrink-0',
].join(' ');

export const summaryMainClass = 'flex min-w-0 flex-1 flex-col';

export const summaryMainTitleClass = 'truncate text-label-base font-medium text-fg-default';

export const summaryMainSubClass = 'truncate text-body-sm text-fg-muted';
