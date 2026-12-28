export const siteFaqRootClass = 'flex w-full flex-col gap-3.5';

export const siteFaqItemClass = [
  'group/faq flex w-full min-w-0 flex-col overflow-hidden rounded-4xl border border-transparent bg-neutral-50 dark:bg-neutral-1850',
  'transition-[background-color,border-color] duration-base ease-standard motion-reduce:transition-none',
  'data-[open]:border-primary-light data-[open]:bg-primary-soft dark:data-[open]:bg-neutral-1800',
].join(' ');

export const siteFaqTriggerClass = [
  'group/trigger flex w-full cursor-pointer appearance-none items-center gap-5 border-0 bg-transparent px-6 py-0 min-h-19 text-start data-[open]:min-h-0 data-[open]:items-start data-[open]:pt-6 data-[open]:pb-0 outline-none select-none',
  'text-h4 font-medium text-neutral-2200 max-md:text-heading-md dark:text-white',
  'transition-[background-color,box-shadow] duration-fast ease-standard motion-reduce:transition-none',
  'hover:bg-primary-soft/60 group-data-[open]/faq:hover:bg-transparent dark:hover:bg-white-a05',
  'focus-visible:shadow-focus-inset-sm',
  'disabled:pointer-events-none disabled:text-neutral-300',
].join(' ');

export const siteFaqLabelClass = 'flex min-h-icon-lg min-w-px flex-1 items-center text-start';

export const siteFaqChipClass = [
  'flex h-control-sm w-11 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-neutral-1350 dark:bg-neutral-1600 dark:text-white',
  'transition-colors duration-base ease-standard motion-reduce:transition-none',
  'group-data-[open]/faq:-mb-1 group-data-[open]/faq:bg-primary-150 dark:group-data-[open]/faq:bg-primary-a20',
  '[&_svg]:pointer-events-none [&_svg]:block [&_svg]:size-3 [&_svg]:shrink-0',
].join(' ');

export const siteFaqContentClass =
  'flex flex-col gap-2 px-6 pt-2 pr-6 pb-6 text-body-base md:pr-22 md:text-body-lg font-medium text-neutral-850 dark:text-neutral-300';
