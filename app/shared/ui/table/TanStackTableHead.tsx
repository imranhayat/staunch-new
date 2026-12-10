import { flexRender } from '@tanstack/react-table';
import type { LegacyTable } from '@tanstack/react-table/legacy';
import type { ReactNode } from 'react';

import { cn } from '@/shared/lib/utils';

import { sortOrderFromColumn } from './tanStackTableColumns';
import { stickyCellStyle } from './tanStackTableColumnStyle';
import {
  alignClass,
  headerCellClass,
  headerIconClass,
  pinnedStartEdgeClass,
  sortButtonClass,
} from './tanStackTableTableClasses';
import type { PinColumnMeta, SortIconProps } from './tanStackTableTypes';

type TanStackTableHeadProps<TData extends Record<string, any>> = {
  showExpandColumn: boolean;
  showVerticalLines: boolean;
  sortIcon: (props: SortIconProps) => ReactNode;
  stickyHeader: boolean;
  table: LegacyTable<TData>;
};

export function TanStackTableHead<TData extends Record<string, any>>({
  showExpandColumn,
  showVerticalLines,
  sortIcon,
  stickyHeader,
  table,
}: TanStackTableHeadProps<TData>) {
  const headerGroups = table.getHeaderGroups();

  return (
    <thead>
      {headerGroups.map((headerGroup, groupIndex) => {
        let renderedFirst = true;
        return (
          <tr key={headerGroup.id}>
            {headerGroup.headers.map((header) => {
              if (header.rowSpan === 0) return null;
              const isFirstOfFirstRow = groupIndex === 0 && renderedFirst;
              renderedFirst = false;
              const meta = header.column.columnDef.meta as PinColumnMeta | undefined;
              const pinned = header.column.getIsPinned();
              const canSort = header.column.getCanSort();
              const sortOrder = sortOrderFromColumn(header.column.getIsSorted());
              const icon = meta?.sortIcon ?? sortIcon;
              const content = flexRender(header.column.columnDef.header, header.getContext());
              const ColumnIcon = meta?.icon;
              const columnIcon = ColumnIcon ? (
                <ColumnIcon className={headerIconClass(sortOrder != null)} />
              ) : null;

              return (
                <th
                  key={header.id}
                  aria-sort={
                    canSort
                      ? sortOrder === 'ascend'
                        ? 'ascending'
                        : sortOrder === 'descend'
                          ? 'descending'
                          : 'none'
                      : undefined
                  }
                  className={cn(
                    headerCellClass,
                    alignClass(meta?.align, meta?.numeric),
                    showVerticalLines && !isFirstOfFirstRow && 'border-s border-subtle',
                    pinned === 'start' && pinnedStartEdgeClass,
                    meta?.headerClassName,
                  )}
                  colSpan={header.colSpan}
                  data-force={meta?.force}
                  rowSpan={header.rowSpan > 1 ? header.rowSpan : undefined}
                  scope={header.colSpan > 1 ? 'colgroup' : 'col'}
                  style={stickyCellStyle(header.column, {
                    isHeader: true,
                    stickyHeader,
                  })}
                >
                  {canSort ? (
                    <button
                      className={cn(
                        sortButtonClass,
                        sortOrder != null && 'text-fg-default',
                        meta?.align === 'right' && 'w-full flex-row-reverse justify-end',
                        meta?.numeric && 'ms-auto flex-row-reverse',
                        meta?.align === 'center' && 'w-full justify-center',
                      )}
                      onClick={header.column.getToggleSortingHandler()}
                      type="button"
                    >
                      {columnIcon}
                      {content}
                      {icon({ sortOrder })}
                    </button>
                  ) : (
                    <>
                      {columnIcon}
                      {content}
                    </>
                  )}
                </th>
              );
            })}
            {showExpandColumn && groupIndex === 0 ? (
              <th
                className={cn(headerCellClass, showVerticalLines && 'border-s border-subtle')}
                rowSpan={headerGroups.length > 1 ? headerGroups.length : undefined}
                style={{
                  width: 40,
                  minWidth: 40,
                  ...(stickyHeader ? { position: 'sticky', top: 0, zIndex: 10 } : {}),
                }}
              />
            ) : null}
          </tr>
        );
      })}
    </thead>
  );
}
