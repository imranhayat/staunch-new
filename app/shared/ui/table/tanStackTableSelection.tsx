import type { LegacyColumnDef as ColumnDef } from '@tanstack/react-table/legacy';

import { Checkbox } from '@/shared/ui/checkbox';

import { freezeLeadingColumns } from './tanStackTableColumns';
import type { TableSelection } from './tanStackTableTypes';

/** `.col-check`: 42px column, 4px right padding, no icon. */
export const COL_CHECK_CLASS = 'w-10.5 min-w-10.5 max-w-10.5 pe-1';

const HEADER_CHECK_GLYPH_CLASS = [
  '[&_[data-slot=checkbox-control]_svg]:text-fg-secondary!',
  '[&_[data-slot=checkbox-control]_svg]:transition-[color,fill] [&_[data-slot=checkbox-control]_svg]:duration-fast [&_[data-slot=checkbox-control]_svg]:ease-standard',
  'hover:[&_[data-slot=checkbox-control]_svg]:text-fg-accent! hover:[&_[data-slot=checkbox-control]_svg]:fill-bg-primary-subtle',
  '[&_[data-check=indeterminate]_svg]:hidden!',
].join(' ');

export const SELECTION_COLUMN_ID = '__select';

export function selectionColumn<TData extends object>(
  selectAllLabel = 'Select all rows',
): ColumnDef<TData, unknown> {
  return {
    id: SELECTION_COLUMN_ID,
    enableSorting: false,
    header: ({ table }) => (
      <Checkbox
        aria-label={selectAllLabel}
        checked={
          table.getIsAllPageRowsSelected()
            ? true
            : table.getIsSomePageRowsSelected()
              ? 'indeterminate'
              : false
        }
        onCheckedChange={(checked) => table.toggleAllPageRowsSelected(checked)}
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        aria-label="Select row"
        checked={row.getIsSelected()}
        onCheckedChange={(checked) => row.toggleSelected(checked)}
      />
    ),
    meta: {
      cellClassName: COL_CHECK_CLASS,
      // The DS header rule also paints the checkbox glyph like a column icon (`.table thead th .icon`):
      // secondary colour, accent on hover, and no glyph at all for the indeterminate state.
      headerClassName: `${COL_CHECK_CLASS} ${HEADER_CHECK_GLYPH_CLASS}`,
      width: 42,
    },
  };
}

export function toSelectionState(selection: TableSelection | undefined) {
  return selection ? { rowSelection: selection.rowSelection } : {};
}

/** The table's column list: the caller's columns (first `frozenColumns` pinned), behind the checkbox column when selecting. */
export function withSelectionColumn<TData extends object>(
  columns: ColumnDef<TData, unknown>[],
  frozenColumns: number,
  hasSelection: boolean,
  selectAllLabel?: string,
): ColumnDef<TData, unknown>[] {
  const frozen = freezeLeadingColumns(columns, frozenColumns);

  if (!hasSelection) return frozen;

  const select = selectionColumn<TData>(selectAllLabel);

  return [frozenColumns > 0 ? freezeLeadingColumns([select], 1)[0] : select, ...frozen];
}
