import * as React from 'react';

import type { CrudAction, CrudDeleteConfig, CrudEditConfig } from './types';

/** The row menu: Edit and Delete from the screen's configs, then the caller's own actions. */
export function useCrudRowActions<T>({
  edit,
  deleteConfig,
  extraActions,
  onEdit,
  onDelete,
}: {
  edit?: CrudEditConfig<T>;
  deleteConfig?: CrudDeleteConfig<T>;
  extraActions?: CrudAction<T>[];
  onEdit: (row: T) => void;
  onDelete: (row: T) => void;
}) {
  return React.useMemo(() => {
    const built: CrudAction<T>[] = [];

    if (edit) {
      built.push({
        key: 'edit',
        label: 'Edit',
        variant: 'outline',
        isVisible: edit.isVisible,
        onClick: (row) => onEdit(row),
      });
    }

    if (deleteConfig) {
      built.push({
        key: 'delete',
        label: 'Delete',
        variant: 'destructive',
        onClick: (row) => onDelete(row),
      });
    }

    if (extraActions?.length) built.push(...extraActions);
    return built;
  }, [edit, deleteConfig, extraActions, onEdit, onDelete]);
}
