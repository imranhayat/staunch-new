import type { ButtonHTMLAttributes, ComponentProps } from 'react';

import { cn } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/button';
import { ChevronLeftIcon, ChevronRightIcon } from '@/shared/ui/icons';

import { gapClass, pageButtonClass, pagesClass, rootClass } from './constants';

export function PaginationNav({ className, ...props }: ComponentProps<'nav'>) {
  return (
    <nav
      className={cn(rootClass, className)}
      data-slot="pagination"
      {...props}
      aria-label={props['aria-label'] ?? 'Pagination'}
    />
  );
}

export function PaginationContent({ className, ...props }: ComponentProps<'ul'>) {
  return <ul className={cn(pagesClass, className)} data-slot="pagination-content" {...props} />;
}

export function PaginationItem({ className, ...props }: ComponentProps<'li'>) {
  return <li className={cn('list-none', className)} data-slot="pagination-item" {...props} />;
}

type PaginationLinkProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  isActive?: boolean;
};

export function PaginationLink({
  className,
  isActive = false,
  type = 'button',
  ...props
}: PaginationLinkProps) {
  return (
    <button
      aria-current={isActive ? 'page' : undefined}
      className={cn(pageButtonClass, className)}
      data-slot="pagination-link"
      type={type}
      {...props}
    />
  );
}

type PaginationStepProps = {
  disabled: boolean;
  onClick: () => void;
};

export function PaginationPrevious({ disabled, onClick }: PaginationStepProps) {
  return (
    <Button
      disabled={disabled}
      leftIcon={<ChevronLeftIcon />}
      onClick={onClick}
      size="sm"
      variant="secondary"
    >
      <span className="sr-only min-[380px]:not-sr-only">Previous</span>
    </Button>
  );
}

export function PaginationNext({ disabled, onClick }: PaginationStepProps) {
  return (
    <Button
      disabled={disabled}
      onClick={onClick}
      rightIcon={<ChevronRightIcon />}
      size="sm"
      variant="secondary"
    >
      <span className="sr-only min-[380px]:not-sr-only">Next</span>
    </Button>
  );
}

export function PaginationEllipsis({ className, ...props }: ComponentProps<'span'>) {
  return (
    <span
      className={cn(gapClass, className)}
      data-slot="pagination-ellipsis"
      {...props}
      aria-hidden="true"
    >
      …
    </span>
  );
}
