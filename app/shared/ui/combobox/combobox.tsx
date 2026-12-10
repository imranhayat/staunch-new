import {
  type ChangeEvent,
  type InputHTMLAttributes,
  type KeyboardEvent,
  useMemo,
  useRef,
  useState,
} from 'react';

import { cn } from '@/shared/lib/utils';
import { Chip } from '@/shared/ui/chip';
import { triggerSpinnerClass } from '@/shared/ui/dropdown/constants';
import { DropdownContext } from '@/shared/ui/dropdown/dropdown-context';
import { DropdownSeparator } from '@/shared/ui/dropdown/dropdown-group';
import { DropdownMenu } from '@/shared/ui/dropdown/dropdown-menu';
import { useDropdown } from '@/shared/ui/dropdown/use-dropdown';
import { getItemClassName, getNodeText } from '@/shared/ui/dropdown/utils';
import { ChevronDownIcon, LoaderIcon, PlusIcon, SearchIcon } from '@/shared/ui/icons';
import { Typography } from '@/shared/ui/Typography';

import { ComboboxFilterContext } from './combobox-context';
import { ComboboxHiddenInputs } from './combobox-hidden-inputs';
import {
  caretClass,
  caretMultipleClass,
  createRowClass,
  emptyClass,
  fieldClass,
  fieldMultipleClass,
  fieldMultipleSizeClass,
  fieldSizeClass,
  innerClass,
  inputClass,
  inputMultipleClass,
  loadingRowClass,
  previewStateClass,
  rootClass,
  searchIconClass,
} from './constants';
import type { ComboboxProps } from './types';

export function Combobox({
  autoHighlight,
  children,
  className,
  contentWidth,
  defaultOpen,
  defaultValue,
  disabled,
  emptyText,
  error = false,
  id,
  indicator: _indicator,
  itemSize = 'sm',
  loading = false,
  loadingMore = false,
  multiple = false,
  name,
  onCreate,
  onLoadMore,
  onOpenChange,
  onValueChange,
  open,
  placeholder = 'Select',
  portal = true,
  previewState,
  query: initialQuery,
  searchPlaceholder,
  showClearAll: _showClearAll,
  showSelected = true,
  size = 'lg',
  value,
  'aria-describedby': ariaDescribedBy,
  'aria-invalid': ariaInvalid,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  ...props
}: ComboboxProps) {
  const [query, setQuery] = useState(initialQuery ?? '');
  const fieldRef = useRef<HTMLDivElement>(null);
  const isInvalid = error || ariaInvalid === true || ariaInvalid === 'true';
  const {
    dropdownId,
    handleRootBlur,
    highlightedId,
    highlightedValue,
    items,
    listId,
    menuRef,
    moveHighlight,
    open: isOpen,
    rootRef,
    select,
    selectedItem,
    selectedItems,
    selectedValues,
    setHighlightedValue,
    setOpen,
    triggerRef,
    value: selectedValue,
  } = useDropdown({
    autoHighlight,
    children,
    defaultOpen,
    defaultValue,
    disabled,
    id,
    multiple,
    onOpenChange,
    onValueChange,
    open,
    query,
    value,
  });
  const selectedText = multiple ? '' : getNodeText(selectedItem?.label);
  const inputValue = isOpen ? query : selectedText;
  const inputPlaceholder =
    isOpen && selectedText ? selectedText : (searchPlaceholder ?? placeholder);
  const hasResults = items.length > 0;
  const showChips = Boolean(multiple && showSelected && selectedItems.length);
  const trimmed = query.trim();
  const showCreate =
    Boolean(onCreate) &&
    trimmed !== '' &&
    !items.some((item) => getNodeText(item.label).toLowerCase() === trimmed.toLowerCase());
  const slot = multiple ? 'multi-select' : 'combobox';
  const resolvedEmpty = emptyText ?? (trimmed ? `No results for “${trimmed}”` : 'No results');

  if (!isOpen && query !== '') {
    setQuery('');
  }

  const filterValue = useMemo(() => ({ query }), [query]);
  const dropdownValue = useMemo(
    () => ({
      highlightedValue,
      indicator: multiple ? ('checkbox' as const) : ('check' as const),
      itemAs: 'div' as const,
      itemSize,
      listId,
      onHighlight: setHighlightedValue,
      onSelect: (next: string) => {
        select(next);
        if (multiple) {
          setQuery('');
        }
      },
      selectedValue: typeof selectedValue === 'string' ? selectedValue : undefined,
      selectedValues,
    }),
    [
      highlightedValue,
      itemSize,
      listId,
      multiple,
      select,
      selectedValue,
      selectedValues,
      setHighlightedValue,
    ],
  );

  function create() {
    onCreate?.(trimmed);
    setOpen(false);
  }

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    setQuery(event.target.value);
    if (!isOpen) {
      setOpen(true);
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    const lastItem = selectedItems.at(-1);

    if (event.key === 'Backspace' && multiple && showSelected && query === '' && lastItem) {
      event.preventDefault();
      select(lastItem.value);
      return;
    }

    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!isOpen) {
        setOpen(true);
        return;
      }
      moveHighlight(event.key === 'ArrowDown' ? 1 : -1);
      return;
    }

    if (event.key === 'Enter' && isOpen) {
      event.preventDefault();
      if (highlightedValue) {
        dropdownValue.onSelect(highlightedValue);
      } else if (showCreate) {
        create();
      }
      return;
    }

    if (event.key === 'Escape' && isOpen) {
      event.preventDefault();
      setOpen(false);
    }
  }

  function handleFieldMouseDown(event: React.MouseEvent<HTMLDivElement>) {
    if (disabled || (event.target as HTMLElement).closest('button')) {
      return;
    }

    if (event.target !== triggerRef.current) {
      event.preventDefault();
      (triggerRef.current as unknown as HTMLInputElement | null)?.focus();
    }

    if (!isOpen) {
      setOpen(true);
    }
  }

  const caret = loading ? (
    <>
      <LoaderIcon className={triggerSpinnerClass} />
      <span className="sr-only">Loading</span>
    </>
  ) : (
    <ChevronDownIcon />
  );

  return (
    <ComboboxFilterContext.Provider value={filterValue}>
      <DropdownContext.Provider value={dropdownValue}>
        <div
          className={cn(rootClass, className)}
          data-disabled={disabled || undefined}
          data-loading={loading || undefined}
          data-slot={slot}
          onBlur={handleRootBlur}
          ref={rootRef}
          role="presentation"
        >
          {/* The field forwards a mouse press to the input; the input is the keyboard target. */}
          {/* eslint-disable-next-line jsx-a11y/no-static-element-interactions */}
          <div
            className={cn(
              fieldClass,
              multiple ? [fieldMultipleClass, fieldMultipleSizeClass[size]] : fieldSizeClass[size],
              previewState && previewStateClass[previewState],
            )}
            data-disabled={disabled || undefined}
            data-invalid={isInvalid || undefined}
            data-loading={loading || undefined}
            data-open={isOpen || undefined}
            data-size={size}
            data-slot={`${slot}-field`}
            onMouseDown={handleFieldMouseDown}
            ref={fieldRef}
          >
            {multiple ? null : (
              <span aria-hidden className={searchIconClass} data-slot={`${slot}-search-icon`}>
                <SearchIcon />
              </span>
            )}
            <div className={innerClass}>
              {showChips
                ? selectedItems.map((item) => (
                    <Chip
                      disabled={disabled}
                      key={item.value}
                      onRemove={() => select(item.value)}
                      size="sm"
                    >
                      {item.label}
                    </Chip>
                  ))
                : null}
              <input
                {...(props as InputHTMLAttributes<HTMLInputElement>)}
                aria-activedescendant={highlightedId}
                aria-autocomplete="list"
                aria-busy={loading || undefined}
                aria-controls={listId}
                aria-describedby={ariaDescribedBy}
                aria-expanded={isOpen}
                aria-haspopup="listbox"
                aria-invalid={isInvalid || undefined}
                aria-label={ariaLabel}
                aria-labelledby={ariaLabelledBy}
                autoComplete="off"
                className={cn(inputClass, multiple && inputMultipleClass)}
                data-slot={`${slot}-input`}
                disabled={disabled}
                id={dropdownId}
                onChange={handleChange}
                onFocus={(event) => event.target.select()}
                onKeyDown={handleKeyDown}
                placeholder={inputPlaceholder}
                ref={(node) => {
                  triggerRef.current = node as unknown as HTMLButtonElement | null;
                }}
                role="combobox"
                type="text"
                value={inputValue}
              />
            </div>
            <span
              className={cn(caretClass, multiple && caretMultipleClass)}
              data-slot={loading ? `${slot}-spinner` : `${slot}-caret`}
            >
              {caret}
            </span>
          </div>
          {isOpen ? (
            <DropdownMenu
              anchorRef={fieldRef}
              contentWidth={contentWidth}
              id={listId}
              listAs="div"
              loadingMore={loadingMore}
              menuRef={menuRef}
              multiple={multiple}
              onBlur={handleRootBlur}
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
                  <Typography
                    as="span"
                    className="text-fg-secondary"
                    fontWeight="regular"
                    variant="body3"
                  >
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
          ) : null}
          {name ? (
            <ComboboxHiddenInputs
              multiple={multiple}
              name={name}
              selectedItems={selectedItems}
              selectedValue={selectedValue}
            />
          ) : null}
        </div>
      </DropdownContext.Provider>
    </ComboboxFilterContext.Provider>
  );
}
