import type { ComponentProps, ReactNode } from 'react';

import { cn } from '@/shared/lib/utils';

/** Secondary text colour that turns `fg-default` while the row is hovered, pressed or selected. */
export const cellSecondaryClass =
  'text-fg-secondary group-aria-selected/row:text-fg-default group-data-[interactive]/row:group-hover/row:text-fg-default group-data-[interactive]/row:group-active/row:text-fg-default group-data-[force=hover]/row:text-fg-default group-data-[force=pressed]/row:text-fg-default';

export function TableCellPrimary({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      {...props}
      className={cn('flex items-center gap-3 font-medium', className)}
      data-slot="table-cell-primary"
    />
  );
}

export function TableCellSecondary({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      {...props}
      className={cn(cellSecondaryClass, className)}
      data-slot="table-cell-secondary"
    />
  );
}

/** Two lines in one cell: a name over its detail, optionally beside a leading avatar. */
export function TableCellStack({
  leading,
  primary,
  secondary,
}: {
  leading?: ReactNode;
  primary: ReactNode;
  secondary: ReactNode;
}) {
  const lines = (
    <div>
      <TableCellPrimary className="text-body-sm">{primary}</TableCellPrimary>
      <TableCellSecondary className="text-body-sm font-regular">{secondary}</TableCellSecondary>
    </div>
  );

  if (!leading) return lines;
  return (
    <div className="flex items-center gap-3" data-slot="table-cell-identity">
      {leading}
      {lines}
    </div>
  );
}

/** Cell text that truncates at 280px (`cell-truncate`); `--_max` overrides the width. */
export function TableCellTruncate({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      {...props}
      className={cn(
        'max-w-(--_max) overflow-hidden text-ellipsis [--_max:--spacing(70)]',
        className,
      )}
      data-slot="table-cell-truncate"
    />
  );
}

/** Filter bar above the table, inside the card. Holds filters only; buttons live in the page header. */
export function TableToolbar({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      {...props}
      className={cn(
        'flex flex-wrap items-center gap-2 border-b border-subtle px-4 py-3',
        className,
      )}
      data-slot="table-toolbar"
    />
  );
}

export function TableFilters({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      {...props}
      className={cn('ms-auto flex flex-wrap items-center justify-end gap-2', className)}
      data-slot="table-filters"
    />
  );
}

/** Selection toolbar: its own white container directly above the card; the one toolbar that holds buttons. */
export function TableSelectionToolbar({
  children,
  className,
  count,
  ...props
}: ComponentProps<'div'> & { count: number }) {
  return (
    <div
      {...props}
      className={cn(
        'mb-2 flex flex-wrap items-center gap-2 rounded-xl border border-subtle bg-bg-surface px-4 py-3',
        className,
      )}
      data-selection=""
      data-slot="table-toolbar"
    >
      <span className="me-auto text-body-base font-medium">{count} selected</span>
      {children}
    </div>
  );
}

export function TableFooter({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      {...props}
      className={cn('border-t border-subtle px-4 py-3', className)}
      data-slot="table-footer"
    />
  );
}
