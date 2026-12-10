import type { ReactNode } from 'react';

import type { DropdownItemProps, DropdownProps } from '@/shared/ui/dropdown';

export type ComboboxItemProps = DropdownItemProps;

export interface ComboboxGroupProps {
  children: ReactNode;
  label: ReactNode;
}

type ComboboxBaseProps = Omit<
  DropdownProps,
  'defaultValue' | 'label' | 'onValueChange' | 'value'
> & {
  emptyText?: string;
  /** Adds a "Create" option at the end of the list; receives the typed text. */
  onCreate?: (query: string) => void;
  searchPlaceholder?: string;
  /** Kept for compatibility; chips sit inside the field and are removed one by one. */
  showClearAll?: boolean;
};

export interface ComboboxSingleProps extends ComboboxBaseProps {
  defaultValue?: string;
  multiple?: false;
  onValueChange?: (value: string) => void;
  showSelected?: never;
  value?: string;
}

export interface ComboboxMultipleProps extends ComboboxBaseProps {
  defaultValue?: string[];
  multiple: true;
  onValueChange?: (value: string[]) => void;
  showSelected?: boolean;
  value?: string[];
}

export type ComboboxProps = ComboboxSingleProps | ComboboxMultipleProps;
