import type { ComponentProps, ReactNode } from 'react';

import type { Toggle } from '@/shared/ui/toggle';

export const CHOICE_LIST_LAYOUTS = ['stack', 'grid'] as const;

/** `stack` is the vertical list of choice rows; `grid` lays icon-over-label `ChoiceTile`s in columns. */
export type ChoiceListLayout = (typeof CHOICE_LIST_LAYOUTS)[number];

export const CHOICE_LIST_COLUMNS = [2, 3, 4, 5] as const;

export type ChoiceListColumns = (typeof CHOICE_LIST_COLUMNS)[number];

export interface ChoiceListProps extends ComponentProps<'div'> {
  /** `grid` only: number of columns (2 on phones). Defaults to 5, the design's visit-type row. */
  columns?: ChoiceListColumns;
  layout?: ChoiceListLayout;
}

export interface ChoiceTileProps extends Omit<ComponentProps<typeof Toggle>, 'variant' | 'size'> {
  /** Icon drawn over the label: secondary colour, accent when pressed. */
  icon?: ReactNode;
}
