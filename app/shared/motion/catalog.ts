import { BUTTON_ENTRIES } from './catalog/button';
import { GL_ENTRIES } from './catalog/gl';
import { LOOP_ENTRIES } from './catalog/loop';
import { MEDIA_ENTRIES } from './catalog/media';
import { POINTER_ENTRIES } from './catalog/pointer';
import { REVEAL_ENTRIES } from './catalog/reveal';
import { SCROLL_ENTRIES } from './catalog/scroll';
import { TEXT_ENTRIES } from './catalog/text';
import type { MotionCatalogEntry } from './catalog/types';

export type { MotionCatalogEntry, MotionGroup } from './catalog/types';

/**
 * Every named animation in the library. Ask for one by its key ("add `roll-button` to the hero")
 * and the matching export is dropped into that section. Entries live in `catalog/<group>.ts`.
 */
export const MOTION_CATALOG = {
  ...BUTTON_ENTRIES,
  ...TEXT_ENTRIES,
  ...REVEAL_ENTRIES,
  ...LOOP_ENTRIES,
  ...MEDIA_ENTRIES,
  ...SCROLL_ENTRIES,
  ...POINTER_ENTRIES,
  ...GL_ENTRIES,
} as const satisfies Record<string, MotionCatalogEntry>;

export type MotionName = keyof typeof MOTION_CATALOG;
