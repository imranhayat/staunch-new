import type * as React from 'react';

import type {
  CrudAction,
  CrudBulkAction,
  CrudColumn,
  CrudCreateConfig,
  CrudDeleteConfig,
  CrudEditConfig,
  CrudEmptyConfig,
  CrudFilterConfig,
  CrudFilters,
  CrudPageParams,
  CrudPageResult,
  CrudSearchConfig,
  CrudTab,
} from './types';

export type CrudScreenProps<T extends object> = {
  columns: CrudColumn<T>[];
  fetchPage: (params: CrudPageParams) => Promise<CrudPageResult<T>>;
  getRowId: (row: T) => string;
  title?: string;
  description?: string;
  search?: CrudSearchConfig | false;
  paramPrefix?: string;
  pageSize?: number;
  pageSizeOptions?: number[];
  pagination?: boolean;
  toolbar?: React.ReactNode;
  filters?: CrudFilters;
  /**
   * Filter dropdowns in the filter row. Their values reach `fetchPage` in `params.filters[key]`,
   * merged with `filters`, and live in the URL.
   */
  filterConfig?: CrudFilterConfig[];
  tabs?: CrudTab[];
  initialTab?: string;
  activeTab?: string;
  onTabChange?: (tab: string) => void;
  create?: CrudCreateConfig<T>;
  edit?: CrudEditConfig<T>;
  delete?: CrudDeleteConfig<T>;
  empty?: CrudEmptyConfig;
  actions?: CrudAction<T>[];
  /** Adds a checkbox column. The header box ticks the rows of the current page. Off by default. */
  selectable?: boolean;
  /** Buttons in the selection bar, run on the ticked rows. Only used with `selectable`. */
  bulkActions?: CrudBulkAction<T>[];
  /** Called with the ticked rows each time the selection changes. Only used with `selectable`. */
  onSelectionChange?: (rows: T[]) => void;
  onRowClick?: (row: T) => void;
  getRowLabel?: (row: T) => string;
  className?: string;
  withToaster?: boolean;
  entityLabel?: string;
  /** Scrolling element to keep in place when the tab changes. Defaults to the app shell content area. */
  getScrollContainer?: () => HTMLElement | null;
  /** Keep the first column fixed while the rest of the table scrolls sideways. */
  stickyFirstColumn?: boolean;
};
