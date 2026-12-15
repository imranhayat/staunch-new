import { DAYS_IN_WEEK } from '@/shared/ui/calendar';

export const ARROW_DAY_STEP = {
  ArrowDown: DAYS_IN_WEEK,
  ArrowLeft: -1,
  ArrowRight: 1,
  ArrowUp: -DAYS_IN_WEEK,
} as const;

export const fieldRootClass = 'relative flex w-full min-w-0 flex-col';

/** Portalled to `document.body`, above dialogs (`--z-modal`), so no ancestor can clip it. */
export const popoverClass =
  'z-[calc(var(--z-modal)+1)] w-max max-w-[calc(100vw---spacing(8))] outline-hidden';

export const DEFAULT_PLACEHOLDER = 'Pick a date';

export const DEFAULT_RANGE_PLACEHOLDER = 'Pick a date range';
