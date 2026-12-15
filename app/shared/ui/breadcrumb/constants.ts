export const listClass =
  'm-0 flex list-none flex-wrap items-center gap-1 p-0 font-body text-body-base font-regular wrap-break-word max-sm:[&>li:not(:nth-last-child(-n+3))]:hidden';

/** Ancestors are links (or buttons through `asChild`); `--_max` is the DS private truncation width. */
export const linkClass = [
  '[--_max:--spacing(50)] max-w-(--_max) overflow-hidden rounded-xs border-0 bg-transparent px-1 text-ellipsis whitespace-nowrap text-fg-secondary no-underline',
  'hover:text-fg-default hover:underline active:text-fg-default active:underline',
  'focus-visible:shadow-focus focus-visible:outline-none',
].join(' ');

export const pageClass = 'px-1 font-medium text-fg-default';

export const separatorClass = 'inline-flex text-fg-secondary [&>svg]:size-icon-sm';
