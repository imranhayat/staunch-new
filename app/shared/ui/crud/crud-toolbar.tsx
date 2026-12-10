import type * as React from 'react';

import { cn } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/button';
import { PlusIcon } from '@/shared/ui/icons';
import { Search } from '@/shared/ui/search';

import { CrudFilterDropdown } from './crud-filter-dropdown';
import { CrudTabs } from './crud-tabs';
import type { CrudFilterConfig, CrudFilterValues, CrudTab } from './types';

export type CrudToolbarProps = {
  searchParam?: string;
  searchDebounceMs?: number;
  searchPlaceholder?: string;
  showSearch?: boolean;
  addLabel?: string;
  onAdd?: () => void;
  toolbar?: React.ReactNode;
  tabs?: CrudTab[];
  activeTab?: string | null;
  onTabChange?: (value: string) => void;
  filterConfig?: CrudFilterConfig[];
  filterValues?: CrudFilterValues;
  onFilterChange?: (key: string, value: string | string[] | null) => void;
  onFiltersReset?: () => void;
  className?: string;
};

/**
 * The list screen's header controls: the underline tab row, then one filter row (filters on the left,
 * search on the right) above the table card. The row holds no buttons unless the screen has no page
 * header.
 */
export function CrudToolbar({
  searchParam,
  searchDebounceMs,
  searchPlaceholder,
  showSearch = true,
  addLabel = 'Add',
  onAdd,
  toolbar,
  tabs,
  activeTab,
  onTabChange,
  filterConfig,
  filterValues = {},
  onFilterChange,
  onFiltersReset,
  className,
}: CrudToolbarProps) {
  const showTabs = Boolean(tabs?.length && onTabChange);
  const hasFilters = Boolean(filterConfig?.length && onFilterChange);
  const filtersActive = Object.keys(filterValues).length > 0;
  const showRow = showSearch || hasFilters || Boolean(toolbar) || Boolean(onAdd);

  if (!showTabs && !showRow) return null;

  return (
    <div className={cn('flex flex-col gap-4', className)} data-slot="crud-toolbar">
      {showTabs ? (
        <CrudTabs onValueChange={onTabChange!} tabs={tabs!} value={activeTab ?? tabs![0]!.value} />
      ) : null}

      {showRow ? (
        <div className="flex flex-wrap items-center gap-1.5" data-slot="toolbar">
          {hasFilters
            ? filterConfig!.map((filter) => (
                <CrudFilterDropdown
                  filter={filter}
                  key={filter.key}
                  onChange={onFilterChange!}
                  value={filterValues[filter.key]}
                />
              ))
            : null}
          {hasFilters && filtersActive && onFiltersReset ? (
            <Button
              aria-label="Reset filters"
              className="px-2"
              onClick={onFiltersReset}
              size="sm"
              type="button"
              variant="link"
            >
              Reset
            </Button>
          ) : null}
          {toolbar}
          <div className="min-w-0 flex-1" data-slot="toolbar-grow" />
          {showSearch ? (
            <Search
              className="w-search max-w-full transition-[width] duration-base ease-standard focus-within:w-search-expanded"
              debounceMs={searchDebounceMs}
              param={searchParam}
              placeholder={searchPlaceholder}
              size="sm"
            />
          ) : null}
          {onAdd ? (
            <Button leftIcon={<PlusIcon />} onClick={onAdd} size="sm" type="button">
              {addLabel}
            </Button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
