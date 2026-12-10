import type { ButtonHTMLAttributes, ReactElement, ReactNode } from 'react';

export type DropdownSize = 'sm' | 'md' | 'lg' | 'xl';

export type DropdownItemSize = 'sm' | 'lg';

export type DropdownItemInteraction = 'default' | 'hover';

/** `check` = checkmark on the right (default). `radio` / `checkbox` = control on the left. */
export type DropdownIndicator = 'check' | 'checkbox' | 'radio';

export interface DropdownItemMeta {
  disabled?: boolean;
  label: ReactNode;
  /** Shown beside the value in the trigger when this option is selected. */
  leftIcon?: ReactNode;
  value: string;
}

export interface DropdownItemProps {
  children: ReactNode;
  className?: string;
  disabled?: boolean;
  interaction?: DropdownItemInteraction;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  size?: DropdownItemSize;
  supportingText?: ReactNode;
  value?: string;
}

export interface DropdownProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'value' | 'onChange' | 'size'
> {
  /** Highlight the first option while the list is open and nothing is highlighted. Defaults to `true`. */
  autoHighlight?: boolean;
  children: ReactNode;
  /** Fixed menu width in px. Defaults to the trigger width, or content width for custom triggers. */
  contentWidth?: number;
  defaultOpen?: boolean;
  defaultValue?: string;
  error?: boolean;
  /** Selection glyph in the menu. Defaults to `check`. */
  indicator?: DropdownIndicator;
  itemSize?: DropdownItemSize;
  /** Filter-style trigger: the label sits beside the selected value ("Compliance  Yellow, Red"). */
  label?: ReactNode;
  loading?: boolean;
  loadingMore?: boolean;
  name?: string;
  onLoadMore?: () => void;
  onOpenChange?: (open: boolean) => void;
  onValueChange?: (value: string) => void;
  open?: boolean;
  placeholder?: string;
  /** Forces a trigger state visually (design-system specimens). */
  previewState?: 'focus' | 'hover';
  /** `false` draws the menu in place under the field instead of in a portal (design-system specimens). */
  portal?: boolean;
  query?: string;
  size?: DropdownSize;
  /** Custom trigger (e.g. Chip). Falls back to the input-styled button. */
  trigger?: ReactElement;
  value?: string;
}
