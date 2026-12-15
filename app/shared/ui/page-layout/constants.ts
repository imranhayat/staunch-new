import type { PageHeaderVariant } from './types';

export const headerClass = 'flex flex-wrap items-center justify-between gap-4';

/** `entity`: a record header whose actions sit on the bottom line of the title block. */
export const headerVariantClass: Record<PageHeaderVariant, string | undefined> = {
  default: undefined,
  entity: 'items-end',
};

export const entityBlockClass = 'flex min-w-0 flex-col gap-2.5';

export const entityCrumbClass = [
  'inline-flex items-center gap-1.5 self-start text-body-base text-fg-tertiary',
  '[&_a]:inline-flex [&_a]:items-center [&_a]:gap-1.5 [&_a]:text-inherit [&_a]:no-underline [&_a]:outline-none [&_a]:hover:text-fg-default [&_a]:focus-visible:shadow-focus',
  '[&_svg]:size-3.5',
].join(' ');

export const entityTitleRowClass = 'flex min-w-0 items-center gap-3';

export const entityTextClass = 'flex min-w-0 flex-col';

export const entityMetaClass = 'm-0 text-body-sm text-fg-tertiary';
