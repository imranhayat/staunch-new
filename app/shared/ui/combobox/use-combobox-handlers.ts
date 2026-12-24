import type { ChangeEvent, KeyboardEvent, MouseEvent, RefObject } from 'react';

type Options = {
  disabled?: boolean;
  highlightedValue?: string | null;
  isOpen: boolean;
  moveHighlight: (step: 1 | -1) => void;
  multiple: boolean;
  onCreate?: (value: string) => void;
  onSelect: (value: string) => void;
  query: string;
  select: (value: string) => void;
  selectedItems: readonly { value: string }[];
  setOpen: (open: boolean) => void;
  setQuery: (query: string) => void;
  showCreate: boolean;
  showSelected: boolean;
  triggerRef: RefObject<unknown>;
  trimmed: string;
};

/** Typing, keyboard and field mouse handlers of the combobox input. */
export function useComboboxHandlers({
  disabled,
  highlightedValue,
  isOpen,
  moveHighlight,
  multiple,
  onCreate,
  onSelect,
  query,
  select,
  selectedItems,
  setOpen,
  setQuery,
  showCreate,
  showSelected,
  triggerRef,
  trimmed,
}: Options) {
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
        onSelect(highlightedValue);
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

  function handleFieldMouseDown(event: MouseEvent<HTMLDivElement>) {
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

  return { create, handleChange, handleFieldMouseDown, handleKeyDown };
}
