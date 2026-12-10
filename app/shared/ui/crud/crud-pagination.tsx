import { cn } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/button';
import { Dropdown, DropdownItem } from '@/shared/ui/dropdown';
import { ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon } from '@/shared/ui/icons';
import {
  getVisiblePages,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNav,
} from '@/shared/ui/pagination';
import { Typography } from '@/shared/ui/Typography';

export type CrudPaginationProps = {
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  pageSize?: number;
  pageSizeOptions?: number[];
  onPageSizeChange?: (pageSize: number) => void;
  total: number;
  itemLabel?: string;
  className?: string;
};

function Pager({
  page,
  pageCount,
  onPageChange,
}: Pick<CrudPaginationProps, 'page' | 'pageCount' | 'onPageChange'>) {
  return (
    <PaginationNav className="gap-1" data-slot="crud-pager">
      <PaginationLink
        aria-label="Previous page"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
      >
        <ChevronLeftIcon className="size-icon-sm" />
      </PaginationLink>
      <Typography
        aria-current="page"
        className="px-2 whitespace-nowrap text-fg-secondary sm:hidden"
        variant="body3"
      >
        Page <span className="text-fg-default">{page}</span> of {pageCount}
      </Typography>
      <PaginationContent className="hidden sm:flex">
        {getVisiblePages(page, pageCount).map((item, index) =>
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
      <PaginationLink
        aria-label="Next page"
        disabled={page >= pageCount}
        onClick={() => onPageChange(page + 1)}
      >
        <ChevronRightIcon className="size-icon-sm" />
      </PaginationLink>
    </PaginationNav>
  );
}

/**
 * The list footer, outside the table card: the range on the left, the pager and the page size on the
 * right. The wording of the range stays "Showing x – y of N <items>".
 */
export function CrudPagination({
  page,
  pageCount,
  onPageChange,
  pageSize,
  pageSizeOptions,
  onPageSizeChange,
  total,
  itemLabel = 'items',
  className,
}: CrudPaginationProps) {
  const showingFrom = total === 0 ? 0 : (page - 1) * (pageSize ?? 0) + 1;
  const showingTo = total === 0 ? 0 : Math.min(page * (pageSize ?? total), total);
  const showPageSize = pageSize != null && Boolean(pageSizeOptions?.length) && onPageSizeChange;

  if (total === 0 && !showPageSize) {
    return null;
  }

  return (
    <div
      className={cn(
        'flex flex-col items-stretch gap-2 px-1',
        'sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-x-6',
        className,
      )}
      data-slot="crud-pagination"
    >
      {total > 0 ? (
        <Typography className="min-w-0 text-fg-tertiary" variant="body3">
          Showing{' '}
          <span className="text-fg-default">
            {showingFrom} – {showingTo}
          </span>{' '}
          of {total} {itemLabel}
        </Typography>
      ) : (
        <span />
      )}
      <div className="flex flex-wrap items-center justify-between gap-2 sm:justify-end">
        {total > 0 && pageCount > 1 ? (
          <Pager onPageChange={onPageChange} page={page} pageCount={pageCount} />
        ) : null}
        {showPageSize ? (
          <Dropdown
            aria-label="Rows per page"
            className="w-auto"
            onValueChange={(value) => onPageSizeChange?.(Number(value))}
            size="sm"
            trigger={
              <Button
                className="gap-1 ps-2.5 pe-2 text-label-base font-regular"
                rightIcon={<ChevronDownIcon className="size-icon-sm text-fg-tertiary" />}
                role="combobox"
                size="sm"
                type="button"
                variant="secondary"
              >
                {pageSize} /page
              </Button>
            }
            value={String(pageSize)}
          >
            {pageSizeOptions!.map((size) => (
              <DropdownItem key={size} value={String(size)}>
                {size}
              </DropdownItem>
            ))}
          </Dropdown>
        ) : null}
      </div>
    </div>
  );
}
