import type { CardMediaVariant } from './types';

/**
 * The DS card keeps its padding in one private property (`--_p`) that the header, body and footer read.
 * A card inside a card gets 16 padding and a label-lg title.
 */
export const cardClass = [
  'group/card flex min-w-0 flex-col rounded-xl border border-subtle bg-bg-surface text-start text-fg-default no-underline',
  '[--_p:var(--space-20)] data-[padding=sm]:[--_p:var(--space-12)] data-[padding=lg]:[--_p:var(--space-24)]',
  '[--_ov:transparent] [background-image:linear-gradient(var(--_ov),var(--_ov))] [background-origin:border-box]',
  String.raw`[transition:--\_ov_var(--duration-fast)_var(--ease-standard)]`,
  '[&_[data-slot=card]]:[--_p:var(--space-16)]',
  '[&_[data-slot=card]_[data-slot=card-title]]:text-label-lg [&_[data-slot=card]_[data-slot=card-title]]:font-medium',
  'data-[tone=danger]:border-danger',
  'data-[interactive]:cursor-pointer',
  'data-[interactive]:hover:[--_ov:var(--state-hover)] data-[interactive]:active:[--_ov:var(--state-pressed)]',
  '[a&]:data-[interactive]:hover:underline [a&]:data-[interactive]:active:underline',
  '[a&]:data-[interactive]:focus-visible:rounded-xs',
  '[button&]:px-1.5 [button&]:py-px',
  'data-[interactive]:focus-visible:border-focus data-[interactive]:focus-visible:shadow-focus data-[interactive]:outline-none',
].join(' ');

export const headerClass =
  'flex items-start justify-between gap-3 px-(--_p) pt-(--_p) last:pb-(--_p)';

export const headerTextClass = 'min-w-0';

export const titleClass = 'm-0 text-heading-md font-semibold text-fg-default';

export const descriptionClass = [
  'm-0 text-body-sm text-fg-secondary',
  'group-data-[interactive]/card:group-hover/card:text-fg-default group-data-[interactive]/card:group-active/card:text-fg-default',
].join(' ');

export const actionClass = 'flex shrink-0';

export const contentClass = 'flex-1 p-(--_p) [[data-slot=card-header]+&]:pt-3';

export const footerClass =
  'flex items-center justify-end gap-2 border-t border-subtle px-(--_p) py-3';

export const footerActionsClass = 'flex items-center gap-2';

export const mediaClass: Record<CardMediaVariant, string> = {
  cover:
    'h-40 w-full shrink-0 overflow-hidden rounded-t-[inherit] [&_img]:block [&_img]:size-full [&_img]:object-cover',
  icon: 'col-span-full flex size-8 shrink-0 items-center justify-center text-fg-primary [&_svg]:size-8',
};
