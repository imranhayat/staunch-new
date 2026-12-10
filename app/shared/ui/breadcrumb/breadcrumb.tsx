import { Slot } from 'radix-ui';
import type { ComponentProps } from 'react';

import { cn } from '@/shared/lib/utils';
import { ChevronRightIcon, EllipsisIcon } from '@/shared/ui/icons';

import { linkClass, listClass, pageClass, separatorClass } from './constants';

function Breadcrumb({ className, ...props }: ComponentProps<'nav'>) {
  return (
    <nav aria-label="breadcrumb" className={cn(className)} data-slot="breadcrumb" {...props} />
  );
}

function BreadcrumbList({ className, ...props }: ComponentProps<'ol'>) {
  return <ol className={cn(listClass, className)} data-slot="breadcrumb-list" {...props} />;
}

function BreadcrumbItem({ className, ...props }: ComponentProps<'li'>) {
  return (
    <li
      className={cn('inline-flex min-w-0 items-center gap-1', className)}
      data-slot="breadcrumb-item"
      {...props}
    />
  );
}

function BreadcrumbLink({
  asChild,
  className,
  ...props
}: ComponentProps<'a'> & {
  asChild?: boolean;
}) {
  const Comp = asChild ? Slot.Root : 'a';

  return <Comp className={cn(linkClass, className)} data-slot="breadcrumb-link" {...props} />;
}

function BreadcrumbPage({ className, ...props }: ComponentProps<'span'>) {
  return (
    <span
      aria-current="page"
      aria-disabled="true"
      className={cn(pageClass, className)}
      data-slot="breadcrumb-page"
      role="link"
      {...props}
    />
  );
}

function BreadcrumbSeparator({ children, className, ...props }: ComponentProps<'li'>) {
  return (
    <li
      aria-hidden="true"
      className={cn(separatorClass, className)}
      data-slot="breadcrumb-separator"
      role="presentation"
      {...props}
    >
      {children ?? <ChevronRightIcon className="size-icon-sm" />}
    </li>
  );
}

function BreadcrumbEllipsis({ className, ...props }: ComponentProps<'span'>) {
  return (
    <span
      aria-hidden="true"
      className={cn('flex size-5 items-center justify-center text-fg-secondary', className)}
      data-slot="breadcrumb-ellipsis"
      role="presentation"
      {...props}
    >
      <EllipsisIcon className="size-icon-sm" />
    </span>
  );
}

export {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
};
