export const rootClass =
  'flex w-full flex-col overflow-hidden rounded-xl border border-solid border-subtle bg-bg-surface';

export const itemClass =
  'flex w-full min-w-0 flex-col not-last:border-b not-last:border-solid not-last:border-subtle';

export const headerClass = 'm-0 w-full';

/** Inset ring: the root clips overflow, so the focus ring is drawn inside the row (border-focus + shadow-focus). */
export const triggerClass = [
  'group/trigger flex w-full cursor-pointer appearance-none items-center gap-2 border-0 bg-transparent',
  'px-4 py-3 text-start text-label-base font-medium text-fg-default outline-none select-none',
  'transition-[background-color,box-shadow] duration-fast ease-standard motion-reduce:transition-none',
  'hover:bg-state-hover active:bg-state-pressed',
  'focus-visible:bg-state-hover focus-visible:[box-shadow:inset_0_0_0_var(--border-width)_var(--border-focus),inset_0_0_0_calc(var(--border-width)*3)_var(--ring-focus)]',
  'disabled:pointer-events-none disabled:cursor-not-allowed disabled:text-fg-muted',
].join(' ');

export const iconClass = [
  'flex size-icon-md shrink-0 items-center justify-center text-current',
  'transition-transform duration-base ease-standard motion-reduce:transition-none',
  'group-data-[open]/trigger:rotate-180',
  '[&_svg]:pointer-events-none [&_svg]:block [&_svg]:size-icon-md [&_svg]:shrink-0',
].join(' ');

export const panelClass =
  'grid w-full transition-[grid-template-rows] duration-base ease-standard motion-reduce:transition-none';

export const panelOpenClass = 'grid-rows-[1fr]';

export const panelClosedClass = 'grid-rows-[0fr]';

export const panelInnerClass = 'min-h-0 overflow-hidden';

export const contentClass =
  'flex flex-col gap-2 px-4 pb-4 text-body-base font-regular text-fg-default';
