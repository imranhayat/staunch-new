import { cn } from '@/shared/lib/utils';
import { Typography } from '@/shared/ui/Typography';

import { footerClass, footerPaddedClass } from './constants';
import {
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNav,
  PaginationNext,
  PaginationPrevious,
} from './pagination-parts';
import type { PaginationControlsProps, PaginationProps } from './types';
import { getVisiblePages } from './utils';

export {
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNav,
  PaginationNext,
  PaginationPrevious,
};

export function PaginationControls({
  className,
  label,
  onPageChange,
  page,
  pageCount,
}: PaginationControlsProps) {
  if (pageCount <= 1) {
    return null;
  }

  const pages = getVisiblePages(page, pageCount);

  return (
    <PaginationNav aria-label={label} className={cn('gap-2', className)}>
      <PaginationPrevious disabled={page <= 1} onClick={() => onPageChange(page - 1)} />
      <Typography
        aria-current="page"
        className="min-w-0 flex-1 text-center whitespace-nowrap text-fg-secondary sm:hidden"
        variant="body3"
      >
        Page <span className="text-fg-default">{page}</span> of {pageCount}
      </Typography>
      <PaginationContent className="hidden sm:flex">
        {pages.map((item, index) =>
          item === '...' ? (
            <PaginationItem aria-hidden="true" key={`ellipsis-${index}`}>
              <PaginationEllipsis />
            </PaginationItem>
          ) : (
            <PaginationItem key={item}>
              <PaginationLink
                aria-label={`Page ${item}`}
                isActive={item === page}
                onClick={() => onPageChange(item)}
              >
                {item}
              </PaginationLink>
            </PaginationItem>
          ),
        )}
      </PaginationContent>
      <PaginationNext disabled={page >= pageCount} onClick={() => onPageChange(page + 1)} />
    </PaginationNav>
  );
}

export function Pagination({
  className,
  itemLabel = 'items',
  label,
  onPageChange,
  padded = true,
  page,
  pageCount,
  showingFrom,
  showingTo,
  total,
}: PaginationProps) {
  if (total === 0) {
    return null;
  }

  return (
    <div
      className={cn(footerClass, padded && footerPaddedClass, className)}
      data-slot="pagination-footer"
    >
      <Typography className="text-fg-tertiary" variant="body3">
        Showing{' '}
        <span className="text-fg-default">
          {showingFrom} – {showingTo}
        </span>{' '}
        of {total} {itemLabel}
      </Typography>
      <PaginationControls
        label={label}
        onPageChange={onPageChange}
        page={page}
        pageCount={pageCount}
      />
    </div>
  );
}
