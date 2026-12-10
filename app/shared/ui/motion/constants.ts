import type { PageEnterVariant } from './types';

/** Matches `--duration-base` (160ms): how long a closing overlay stays mounted to play its exit. */
export const EXIT_MS = 160;

/** The entrance each screen type gets. Defined once; pages never pick their own. */
export const PAGE_ENTER_CLASS: Record<PageEnterVariant, string> = {
  auth: 'enter-slide',
  app: 'enter-fade',
};
