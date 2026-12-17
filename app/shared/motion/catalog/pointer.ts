import type { MotionCatalogEntry } from './types';

export const POINTER_ENTRIES = {
  'use-card-carousel': {
    exports: ['useCardCarousel'],
    group: 'pointer',
    summary:
      'Hook: paged card carousel with an eased glide per card, drag or swipe with flick-to-nearest and arrow-key paging.',
    title: 'Card carousel hook',
  },
  'dual-cursor': {
    exports: ['DualCursor'],
    group: 'pointer',
    summary: 'Desktop dot plus trailing ring cursor with magnetic pull on interactive elements.',
    title: 'Dual cursor',
  },
} as const satisfies Record<string, MotionCatalogEntry>;
