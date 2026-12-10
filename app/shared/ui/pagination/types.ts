export type PaginationOptions = {
  /** Noun in “Showing 1 – 20 of 500 {itemLabel}”. Defaults to `items`. */
  itemLabel?: string;
  /** Accessible name of the pagination nav. Defaults to `Pagination`. */
  label?: string;
  pageSize?: number;
};

export type PaginationControlsProps = {
  className?: string;
  label?: string;
  onPageChange: (page: number) => void;
  page: number;
  pageCount: number;
};

export type PaginationProps = {
  className?: string;
  /** Noun after the total (“of 48 items”). Defaults to `items`. */
  itemLabel?: string;
  label?: string;
  onPageChange: (page: number) => void;
  /** Surface fill and 16 by 12 padding of the footer (default on); the design-system specimens turn it off. */
  padded?: boolean;
  page: number;
  pageCount: number;
  showingFrom: number;
  showingTo: number;
  total: number;
};
