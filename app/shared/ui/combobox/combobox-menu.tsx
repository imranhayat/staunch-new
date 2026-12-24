import type { FocusEventHandler, ReactNode, RefObject } from 'react';

import { cn } from '@/shared/lib/utils';
import { triggerSpinnerClass } from '@/shared/ui/dropdown/constants';
import { DropdownSeparator } from '@/shared/ui/dropdown/dropdown-group';
import { DropdownMenu } from '@/shared/ui/dropdown/dropdown-menu';
import { getItemClassName } from '@/shared/ui/dropdown/utils';
import { LoaderIcon, PlusIcon } from '@/shared/ui/icons';
import { Typography } from '@/shared/ui/Typography';

import { createRowClass, emptyClass, loadingRowClass } from './constants';

type ComboboxMenuProps = {
  anchorRef: RefObject<HTMLElement | null>;
  children: ReactNode;
  contentWidth?: number;
  create: () => void;
  hasResults: boolean;
  listId: string;
  loading: boolean;
  loadingMore: boolean;
  menuRef: RefObject<HTMLDivElement | null>;
  multiple: boolean;
  onBlur: FocusEventHandler<HTMLElement>;
  onLoadMore?: () => void;
  portal: boolean;
  resolvedEmpty: ReactNode;
  showCreate: boolean;
  slot: string;
  trimmed: string;
};

/** The open list of a combobox: results, the empty or loading row, and the create row. */
export function ComboboxMenu({
  anchorRef,
  children,
  contentWidth,
  create,
  hasResults,
  listId,
  loading,
  loadingMore,
  menuRef,
  multiple,
  onBlur,
  onLoadMore,
  portal,
  resolvedEmpty,
  showCreate,
  slot,
  trimmed,
}: ComboboxMenuProps) {
  return (
    <DropdownMenu
      anchorRef={anchorRef}
      contentWidth={contentWidth}
      id={listId}
      listAs="div"
      loadingMore={loadingMore}
      menuRef={menuRef}
      multiple={multiple}
      onBlur={onBlur}
      onLoadMore={onLoadMore}
      portal={portal}
    >
      {loading ? (
        <div className={loadingRowClass} data-slot={`${slot}-loading`}>
          <LoaderIcon className={cn(triggerSpinnerClass, 'size-icon-sm')} />
          <span className="sr-only">Loading</span>
        </div>
      ) : hasResults ? (
        children
      ) : (
        <div className={emptyClass} data-slot={`${slot}-empty`}>
          <Typography as="span" className="text-fg-secondary" fontWeight="regular" variant="body3">
            {resolvedEmpty}
          </Typography>
        </div>
      )}
      {showCreate && !loading ? (
        <>
          {hasResults ? <DropdownSeparator /> : null}
          <div
            aria-selected={false}
            className={cn(getItemClassName(), createRowClass)}
            data-slot="combobox-create"
            onClick={create}
            onKeyDown={(event) => event.key === 'Enter' && create()}
            onMouseDown={(event) => event.preventDefault()}
            role="option"
            tabIndex={-1}
          >
            <PlusIcon />
            <span>Create &ldquo;{trimmed}&rdquo;</span>
          </div>
        </>
      ) : null}
    </DropdownMenu>
  );
}
