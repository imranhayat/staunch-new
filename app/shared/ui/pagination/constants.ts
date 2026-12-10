export const rootClass = 'flex items-center';

export const footerClass = 'flex flex-wrap items-center justify-between gap-3';

export const footerPaddedClass = 'bg-bg-surface px-4 py-3';

export const pagesClass = 'm-0 flex list-none items-center gap-1 p-0 max-sm:hidden';

// Design page button: radius 10, regular weight, a transparent border that becomes the current page's edge
// (and the hover edge), and a 0.96 press scale instead of a pressed wash.
export const pageButtonClass = [
  'inline-grid h-control-sm min-w-control-sm cursor-pointer appearance-none place-items-center rounded-row border border-transparent bg-transparent px-2 font-body text-label-base font-regular text-fg-default no-underline outline-none select-none',
  '[--_ov:transparent] [background-image:linear-gradient(var(--_ov),var(--_ov))]',
  String.raw`[transition:--\_ov_var(--duration-fast)_var(--ease-standard),border-color_var(--duration-fast)_var(--ease-standard),transform_var(--duration-fast)_var(--ease-standard)]`,
  'hover:[--_ov:var(--bg-primary-hover)] hover:border-[color-mix(in_oklab,var(--bg-primary)_45%,transparent)]',
  'active:[--_ov:var(--bg-primary-hover)] active:scale-[.96]',
  'focus-visible:[box-shadow:inset_0_0_0_var(--border-width)_var(--border-focus),var(--shadow-focus)]',
  'focus-visible:rounded-xs',
  'aria-[current=page]:border-default aria-[current=page]:bg-bg-surface',
  'disabled:cursor-not-allowed disabled:[--_ov:transparent] disabled:text-fg-muted',
].join(' ');

export const gapClass = 'inline-grid min-w-control-sm place-items-center text-fg-tertiary';
