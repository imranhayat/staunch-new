export const tabRowClass = [
  'relative isolate flex flex-wrap items-start gap-x-4 gap-y-3',
  "after:pointer-events-none after:absolute after:-z-1 after:inset-x-0 after:bottom-0 after:h-px after:bg-(--border-subtle) after:content-['']",
  '*:data-[slot=tabs]:flex-[1_0_auto] *:data-[slot=tabs]:[box-shadow:none]',
  'in-data-[detail=open]:*:data-[slot=tabs]:gap-0',
];

export const tabRowFiltersClass = [
  'mb-3 ms-auto flex h-9 flex-none items-center gap-2',
  '[&>*:has(>input[type=search])]:w-48 [&>*:has(>input[type=search])]:transition-[width] [&>*:has(>input[type=search])]:duration-base [&>*:has(>input[type=search])]:ease-standard',
  '[&>*:has(>input[type=search]):focus-within]:w-64',
  'in-data-[detail=open]:[&>*:has(>input[type=search])]:w-38',
];

export const tabRowFilterGroupClass = 'flex gap-2 in-data-[detail=open]:hidden';

/** Put this on the button that stands in for the folded filters. */
export const tabRowFilterButtonClass = 'order-2 hidden in-data-[detail=open]:inline-flex';
