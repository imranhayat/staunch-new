import type { FocusEventHandler } from 'react';

import type { InputSize } from '@/shared/ui/input';

export const COUNTRY_SELECT_SIZES = ['sm', 'md', 'lg', 'xl'] as const;

export type CountrySelectSize = InputSize;

export type CountrySelectOption = {
  divider?: boolean;
  label: string;
  value?: string;
};

export interface CountrySelectProps {
  'aria-label'?: string;
  disabled?: boolean;
  name?: string;
  onBlur?: FocusEventHandler<HTMLElement>;
  onChange: (country?: string) => void;
  onFocus?: FocusEventHandler<HTMLElement>;
  options: CountrySelectOption[];
  readOnly?: boolean;
  /** Sets the flag and text size. Phone Input passes its own size; alone it is `lg`. */
  size?: CountrySelectSize;
  value?: string;
}

export interface CountryFlagProps {
  className?: string;
  country?: string;
  size?: CountrySelectSize;
}
