export const navClass = 'flex flex-col gap-0.5 border-r border-subtle px-3 py-7';

export const headingClass = 'px-3 pb-2 text-body-base leading-4.5 text-fg-tertiary';

export const itemClass = [
  'flex h-10 items-center gap-3 rounded-md px-3 text-body-base text-fg-default no-underline outline-none',
  'transition-colors duration-fast ease-standard',
  'hover:bg-state-ghost-hover focus-visible:shadow-focus',
  'data-[force=hover]:bg-state-ghost-hover data-[force=focus]:shadow-focus',
  'aria-[current=page]:bg-bg-primary-faint aria-[current=page]:font-medium',
  'aria-disabled:pointer-events-none aria-disabled:text-fg-muted',
].join(' ');

export const iconClass = [
  'flex shrink-0 items-center text-fg-secondary [&_svg]:size-4.5',
  'group-aria-[current=page]/sub-nav-item:text-fg-accent group-aria-[current=page]/sub-nav-item:[&_svg]:fill-fill-icon-brand',
].join(' ');
