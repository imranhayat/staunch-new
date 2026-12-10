import * as React from 'react';

import { getMessageString } from '@/shared/lib/getMessageString';
import { Button, type ButtonProps } from '@/shared/ui/button';
import { TableSelectionToolbar } from '@/shared/ui/table';
import { toast } from '@/shared/ui/toast';

import { CrudDeleteDialog } from './crud-delete-dialog';
import type { CrudBulkAction, CrudListMutators } from './types';

const BUTTON_VARIANT: Record<
  NonNullable<CrudBulkAction<unknown>['variant']>,
  NonNullable<ButtonProps['variant']>
> = {
  default: 'primary',
  destructive: 'danger',
  ghost: 'ghost',
  link: 'link',
  outline: 'secondary',
  secondary: 'secondary',
};

export type CrudSelectionBarProps<T> = {
  rows: T[];
  actions?: CrudBulkAction<T>[];
  list: CrudListMutators<T>;
  onClear: () => void;
};

/**
 * Shown above the table card while rows are ticked: the count, Clear and the page's bulk actions. A
 * polite live region announces the count. An action with `confirm` asks first, and the selection
 * clears once an action resolves.
 */
export function CrudSelectionBar<T>({ rows, actions, list, onClear }: CrudSelectionBarProps<T>) {
  const [running, setRunning] = React.useState<string | null>(null);
  const [pending, setPending] = React.useState<CrudBulkAction<T> | null>(null);
  const count = rows.length;

  async function run(action: CrudBulkAction<T>) {
    setRunning(action.key);
    try {
      await action.onClick(rows, list);
      onClear();
      setPending(null);
    } catch (err) {
      toast.error(getMessageString(err, `${action.label} failed`));
    } finally {
      setRunning(null);
    }
  }

  return (
    <>
      <p aria-live="polite" className="sr-only" data-slot="crud-selection-status" role="status">
        {count > 0 ? `${count} selected` : ''}
      </p>
      {count > 0 ? (
        <div data-slot="crud-selection-bar">
          <TableSelectionToolbar className="mb-0" count={count}>
            <Button onClick={onClear} size="sm" type="button" variant="ghost">
              Clear
            </Button>
            {actions?.map((action) => (
              <Button
                busy={running === action.key}
                disabled={running != null && running !== action.key}
                key={action.key}
                leftIcon={action.icon}
                onClick={() => (action.confirm ? setPending(action) : void run(action))}
                size="sm"
                type="button"
                variant={BUTTON_VARIANT[action.variant ?? 'secondary']}
              >
                {action.label}
              </Button>
            ))}
          </TableSelectionToolbar>
        </div>
      ) : null}
      <CrudDeleteDialog
        cancelLabel={pending?.confirm?.cancelLabel}
        confirmLabel={pending?.confirm?.confirmLabel}
        confirming={pending != null && running === pending.key}
        confirmingLabel={pending?.confirm?.confirmingLabel}
        description={pending?.confirm?.description}
        onConfirm={() => pending && void run(pending)}
        onOpenChange={(open) => {
          if (!open && running == null) setPending(null);
        }}
        open={pending != null}
        title={pending?.confirm?.title}
      />
    </>
  );
}
