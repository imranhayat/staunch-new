import type { RowSelectionState } from '@tanstack/react-table';
import * as React from 'react';

import { useLatestRef } from '@/shared/lib/use-latest-ref';

export type UseCrudSelectionOptions<T> = {
  enabled: boolean;
  items: T[];
  getRowId: (row: T) => string;
  /** Changes whenever the visible list changes by a query (page, page size, search, filter, tab, sort). */
  queryKey: string;
  onSelectionChange?: (rows: T[]) => void;
};

function pruneTo(selection: RowSelectionState, ids: Set<string>): RowSelectionState {
  const kept: RowSelectionState = {};
  for (const id of Object.keys(selection)) {
    if (selection[id] && ids.has(id)) kept[id] = true;
  }
  return Object.keys(kept).length === Object.keys(selection).length ? selection : kept;
}

/**
 * The rows ticked on the current page, keyed by row id. A new query clears the selection, and so does
 * a refetch or patch that takes a row off the page, so it never holds a row that is not on screen.
 */
export function useCrudSelection<T>({
  enabled,
  items,
  getRowId,
  queryKey,
  onSelectionChange,
}: UseCrudSelectionOptions<T>) {
  const [selection, setSelection] = React.useState<RowSelectionState>({});
  const [seen, setSeen] = React.useState({ items, queryKey });

  if (seen.queryKey !== queryKey) {
    setSeen({ items, queryKey });
    setSelection({});
  } else if (seen.items !== items) {
    setSeen({ items, queryKey });
    const pruned = pruneTo(selection, new Set(items.map(getRowId)));
    if (pruned !== selection) setSelection(pruned);
  }

  const selectedRows = React.useMemo(
    () => (enabled ? items.filter((row) => selection[getRowId(row)]) : []),
    [enabled, getRowId, items, selection],
  );

  const clear = React.useCallback(() => setSelection({}), []);

  const notifyRef = useLatestRef(onSelectionChange);
  const selectedKey = selectedRows.map(getRowId).join('|');
  const lastNotified = React.useRef('');
  React.useEffect(() => {
    if (!enabled || lastNotified.current === selectedKey) return;
    lastNotified.current = selectedKey;
    notifyRef.current?.(selectedRows);
    // `selectedRows` is derived from `selectedKey`; only a changed set of ids notifies.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, notifyRef, selectedKey]);

  return { clear, selectedRows, selection, setSelection };
}
