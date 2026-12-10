import { tabCountClass } from './constants';
import type { TabCountVariant } from './types';

/** The pill reads `group-data-selected/tab`, so it has to sit inside an element with the `group/tab` class. */
export function getTabCountClassName(variant: TabCountVariant) {
  return tabCountClass[variant];
}
