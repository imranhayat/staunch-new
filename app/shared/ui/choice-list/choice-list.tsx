import type { ChoiceListProps } from './types';
import { getChoiceListClassName } from './utils';

/**
 * Stack of choice rows (default), or a grid of `ChoiceTile`s with `layout="grid"`.
 * Give it `role="radiogroup"` (or `group`) and an accessible name.
 */
export function ChoiceList({ className, columns, layout, ...props }: ChoiceListProps) {
  return (
    <div
      className={getChoiceListClassName(className, layout, columns)}
      data-layout={layout === 'grid' ? layout : undefined}
      data-slot="choice-list"
      {...props}
    />
  );
}
