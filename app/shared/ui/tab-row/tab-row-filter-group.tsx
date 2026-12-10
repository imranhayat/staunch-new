import type { TabRowFilterGroupProps } from './types';
import { getTabRowFilterGroupClassName } from './utils';

/** The filters that fold into `TabRowFilterButton` while the detail canvas is open. */
export function TabRowFilterGroup({ className, ...props }: TabRowFilterGroupProps) {
  return (
    <div
      className={getTabRowFilterGroupClassName(className)}
      data-slot="table-filters"
      {...props}
    />
  );
}
