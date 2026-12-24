import type { CrudColumn, CrudListMutators } from './types';

export function crudCellValue<T>(column: CrudColumn<T>, row: T, list: CrudListMutators<T>) {
  if (column.render) return column.render(row, list);
  const value = (row as Record<string, unknown>)[column.key];
  if (value == null) return '';
  return String(value);
}
