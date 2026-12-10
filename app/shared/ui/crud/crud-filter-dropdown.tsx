import { cn } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/button';
import { DropdownContext } from '@/shared/ui/dropdown/dropdown-context';
import { DropdownItem } from '@/shared/ui/dropdown/dropdown-item';
import { DropdownMenu } from '@/shared/ui/dropdown/dropdown-menu';
import { useDropdown } from '@/shared/ui/dropdown/use-dropdown';
import { ChevronDownIcon } from '@/shared/ui/icons';

import type { CrudFilterConfig } from './types';

/** The "All" row of a single filter. It is never sent to `fetchPage`. */
const ALL_VALUE = '__crud_all__';
const MENU_MIN_WIDTH = 220;

export type CrudFilterDropdownProps = {
  filter: CrudFilterConfig;
  /** A string for `single`, a string array for `multi`; absent while the filter is on All or empty. */
  value: string | string[] | undefined;
  onChange: (key: string, value: string | string[] | null) => void;
};

/**
 * One filter of the filter row: a 32px trigger that reads `Label` and, once a value is chosen,
 * `Label: value` (the value in the accent colour, the edge turns violet), over the shared dropdown
 * list. `multi` rows carry a checkbox and keep the list open while rows are ticked.
 */
export function CrudFilterDropdown({ filter, value, onChange }: CrudFilterDropdownProps) {
  const multiple = filter.type === 'multi';
  const picked = multiple ? (Array.isArray(value) ? value : []) : [];
  const current = multiple ? picked : typeof value === 'string' ? value : ALL_VALUE;

  const children = (
    <>
      {multiple ? null : <DropdownItem value={ALL_VALUE}>{filter.allLabel ?? 'All'}</DropdownItem>}
      {filter.options.map((option) => (
        <DropdownItem
          key={option.value}
          rightIcon={
            option.count == null ? undefined : (
              <span className="text-fg-tertiary">{option.count}</span>
            )
          }
          value={option.value}
        >
          {option.label}
        </DropdownItem>
      ))}
    </>
  );

  const {
    dropdownId,
    handleRootBlur,
    handleTriggerKeyDown,
    highlightedValue,
    listId,
    menuRef,
    open,
    rootRef,
    select,
    setHighlightedValue,
    setOpen,
    setTriggerNode,
    triggerRef,
  } = useDropdown({
    children,
    multiple,
    onValueChange: (next: string | string[]) => {
      if (Array.isArray(next)) onChange(filter.key, next);
      else onChange(filter.key, next === ALL_VALUE ? null : next);
    },
    value: current,
  });

  const labels = multiple
    ? picked.map((item) => filter.options.find((option) => option.value === item)?.label ?? item)
    : typeof value === 'string'
      ? [filter.options.find((option) => option.value === value)?.label ?? value]
      : [];
  const hasValue = labels.length > 0;
  const contextValue = {
    highlightedValue: highlightedValue,
    indicator: multiple ? ('checkbox' as const) : ('check' as const),
    itemAs: 'li' as const,
    itemSize: 'sm' as const,
    listId: listId,
    onHighlight: setHighlightedValue,
    onSelect: select,
    selectedValue: typeof current === 'string' ? current : undefined,
    selectedValues: multiple ? picked : undefined,
  };

  return (
    <div
      className="relative inline-flex min-w-0"
      data-slot="crud-filter"
      data-filter={filter.key}
      onBlur={handleRootBlur}
      ref={rootRef}
      role="presentation"
    >
      <Button
        aria-controls={listId}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={hasValue ? `${filter.label}: ${labels.join(', ')}` : filter.label}
        className={cn(
          'gap-1.5 ps-3 pe-2.5 text-label-base font-medium',
          '[--_h:var(--size-control-sm)] [background-image:linear-gradient(var(--_ov),var(--_ov))]',
          (hasValue || open) && '[--_bd:var(--border-focus)] [--_bg:var(--bg-primary-hover)]',
        )}
        data-open={open || undefined}
        data-slot="crud-filter-trigger"
        data-value={hasValue || undefined}
        id={dropdownId}
        onClick={() => setOpen(!open)}
        onKeyDown={handleTriggerKeyDown}
        ref={setTriggerNode}
        role="combobox"
        size="sm"
        type="button"
        variant="secondary"
      >
        <span className="shrink-0" data-slot="crud-filter-label">
          {hasValue ? `${filter.label}:` : filter.label}
        </span>
        {hasValue ? (
          <span className="max-w-45 truncate text-fg-accent" data-slot="crud-filter-value">
            {labels.join(', ')}
          </span>
        ) : null}
        <ChevronDownIcon
          className={cn(
            'size-icon-sm shrink-0 text-fg-tertiary transition-transform duration-fast ease-standard motion-reduce:transition-none',
            open && 'rotate-180',
          )}
        />
      </Button>
      {open ? (
        <DropdownContext.Provider value={contextValue}>
          <DropdownMenu
            anchorRef={triggerRef}
            fitContent
            id={listId}
            menuRef={menuRef}
            minWidth={MENU_MIN_WIDTH}
            multiple={multiple}
            onBlur={handleRootBlur}
          >
            {children}
          </DropdownMenu>
        </DropdownContext.Provider>
      ) : null}
    </div>
  );
}
