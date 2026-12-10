export const siteFaqRootClass = 'flex w-full flex-col gap-3.5';

export const siteFaqItemClass = [
  'group/faq flex w-full min-w-0 flex-col overflow-hidden rounded-[30px] border border-transparent bg-site-faq-card',
  'transition-[background-color,border-color] duration-base ease-standard motion-reduce:transition-none',
  'data-[open]:border-site-brand-lighter data-[open]:bg-site-brand-light',
].join(' ');

export const siteFaqTriggerClass = [
  'group/trigger flex w-full cursor-pointer appearance-none items-center gap-5 border-0 bg-transparent px-6 py-0 min-h-[73.5px] text-start data-[open]:min-h-0 data-[open]:items-start data-[open]:pt-[25px] data-[open]:pb-0 outline-none select-none',
  'font-body text-site-body-lg font-medium text-site-text-dark',
  'transition-[background-color,box-shadow] duration-fast ease-standard motion-reduce:transition-none',
  'hover:bg-site-brand-light/60 group-data-[open]/faq:hover:bg-transparent',
  'focus-visible:[box-shadow:inset_0_0_0_2px_var(--color-site-brand)]',
  'disabled:pointer-events-none disabled:text-site-text-light',
].join(' ');

export const siteFaqLabelClass = 'flex min-h-[26px] min-w-px flex-1 items-center text-start';

export const siteFaqChipClass = [
  'flex h-[30px] w-11 shrink-0 items-center justify-center rounded-[20px] bg-site-faq-chip text-site-text-dark',
  'transition-colors duration-base ease-standard motion-reduce:transition-none',
  'group-data-[open]/faq:-mb-1 group-data-[open]/faq:bg-site-chip-violet',
  '[&_svg]:pointer-events-none [&_svg]:block [&_svg]:size-3 [&_svg]:shrink-0',
].join(' ');

export const siteFaqContentClass =
  'flex flex-col gap-2 px-6 pt-2 pr-[88px] pb-[25px] text-site-body font-medium text-site-text-medium';
