import type { TabRowProps } from './types';
import { getTabRowClassName } from './utils';

/**
 * Underline tabs on the left, filters on the right, over one hairline. While an ancestor carries
 * `data-detail="open"` (the detail canvas) the tabs close up and `TabRowFilters` folds into its
 * `TabRowFilterButton`.
 */
export function TabRow({ className, ...props }: TabRowProps) {
  return <div className={getTabRowClassName(className)} data-slot="tab-row" {...props} />;
}
