import { Slot } from 'radix-ui';

import { cn } from '@/shared/lib/utils';

import { listClass, listHeadClass } from './constants';
import type { ListBodyProps, ListHeadProps, ListProps } from './types';
import { getListBodyClassName } from './utils';

/** A record list: an optional head (count and sort), then a body of rows. */
export function List({ className, ...props }: ListProps) {
  return <div {...props} className={cn(listClass, className)} data-slot="list" />;
}

export function ListHead({ className, ...props }: ListHeadProps) {
  return <div {...props} className={cn(listHeadClass, className)} data-slot="list-head" />;
}

export function ListBody({
  asChild = false,
  className,
  variant = 'cards',
  ...props
}: ListBodyProps) {
  const Comp = asChild ? Slot.Root : 'div';

  return (
    <Comp
      {...props}
      className={getListBodyClassName(variant, className)}
      data-slot="list-body"
      data-variant={variant}
    />
  );
}
