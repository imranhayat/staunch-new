import type { TabRowFiltersProps } from './types';
import { getTabRowFiltersClassName } from './utils';

export function TabRowFilters({ className, ...props }: TabRowFiltersProps) {
  return (
    <div className={getTabRowFiltersClassName(className)} data-slot="tab-row-filters" {...props} />
  );
}
