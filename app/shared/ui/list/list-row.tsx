import { Slot } from 'radix-ui';
import { useMemo } from 'react';

import { cn } from '@/shared/lib/utils';
import { ChevronRightIcon } from '@/shared/ui/icons';

import { rowGoClass, rowMainClass, rowMetaClass, rowSubClass, rowTitleClass } from './constants';
import { ListRowContext } from './list-row-context';
import type {
  ListRowGoProps,
  ListRowMainProps,
  ListRowMetaProps,
  ListRowProps,
  ListRowSubProps,
  ListRowTitleProps,
} from './types';
import { getListRowClassName } from './utils';

/**
 * One record as its own card (`variant="card"`) or as a flat feed row. Render it as a link, button
 * or `li` with `asChild`. Selection and unread are shown, never changed, by this component.
 */
export function ListRow({
  asChild = false,
  className,
  selected = false,
  unread = false,
  variant = 'card',
  ...props
}: ListRowProps) {
  const Comp = asChild ? Slot.Root : 'div';
  const context = useMemo(() => ({ unread }), [unread]);

  return (
    <ListRowContext value={context}>
      <Comp
        aria-current={selected ? 'true' : undefined}
        {...props}
        className={getListRowClassName(variant, className)}
        data-slot="list-row"
        data-state={selected ? 'selected' : undefined}
        data-unread={unread ? '' : undefined}
        data-variant={variant}
      />
    </ListRowContext>
  );
}

export function ListRowMain({ className, ...props }: ListRowMainProps) {
  return <span {...props} className={cn(rowMainClass, className)} data-slot="list-row-main" />;
}

export function ListRowTitle({ className, ...props }: ListRowTitleProps) {
  return <span {...props} className={cn(rowTitleClass, className)} data-slot="list-row-title" />;
}

export function ListRowSub({ className, ...props }: ListRowSubProps) {
  return <span {...props} className={cn(rowSubClass, className)} data-slot="list-row-sub" />;
}

/** A fixed-width column (count, date). Hidden while an ancestor carries `data-detail="open"`. */
export function ListRowMeta({ className, ...props }: ListRowMetaProps) {
  return <span {...props} className={cn(rowMetaClass, className)} data-slot="list-row-meta" />;
}

export function ListRowGo({ className, ...props }: ListRowGoProps) {
  return (
    <ChevronRightIcon
      {...props}
      aria-hidden
      className={cn(rowGoClass, className)}
      data-slot="list-row-go"
    />
  );
}
