export const DEFAULT_DELAY_DURATION = 200;
export const CLOSE_DELAY_DURATION = 100;
export const DEFAULT_SIDE_OFFSET = 4;
export const VIEWPORT_PADDING = 8;
export const TOOLTIP_MAX_WIDTH = 240;

/**
 * One dark pill with a 45-degree diamond for the arrow, as the DS draws it: `--_arrow` is the DS private
 * 8px and `--_max` its 240px wrap width. The arrow is the `::after`, placed per `data-side`.
 */
export const contentClass = [
  'pointer-events-auto z-(--z-tooltip) w-max max-w-60 rounded-full bg-bg-inverse px-3 py-1 text-body-sm font-medium text-fg-inverse',
  '[--_arrow:--spacing(2)]',
  "after:absolute after:size-(--_arrow) after:rotate-45 after:rounded-[var(--space-2)] after:bg-inherit after:content-['']",
  'data-[side=top]:after:inset-s-1/2 data-[side=top]:after:-bottom-1 data-[side=top]:after:-ms-1',
  'data-[side=bottom]:after:inset-s-1/2 data-[side=bottom]:after:-top-1 data-[side=bottom]:after:-ms-1',
  'data-[side=left]:after:top-1/2 data-[side=left]:after:-right-1 data-[side=left]:after:-mt-1',
  'data-[side=right]:after:top-1/2 data-[side=right]:after:-left-1 data-[side=right]:after:-mt-1',
].join(' ');

export const keyClass = 'ms-2 opacity-70';
