import type { CountrySelectSize } from './types';

export const DEFAULT_SIZE: CountrySelectSize = 'lg';
export const COUNTRY_MENU_MIN_WIDTH = 280;

export const prefixClass = [
  'flex shrink-0 items-center gap-1 self-stretch text-body-base font-regular text-fg-default outline-none',
  'disabled:pointer-events-none disabled:cursor-not-allowed disabled:text-fg-muted',
].join(' ');

export const prefixSizeClass: Record<CountrySelectSize, string> = {
  sm: '',
  md: '',
  lg: 'text-body-lg',
  xl: 'text-body-lg',
};

export const flagSizeClass: Record<CountrySelectSize, string> = {
  sm: 'size-icon-sm',
  md: 'size-icon-md',
  lg: 'size-icon-lg',
  xl: 'size-icon-lg',
};

export const flagClass = 'relative block shrink-0 overflow-hidden rounded-full bg-bg-muted';

export const flagImageClass = 'absolute inset-0 size-full max-w-none';

export const callingCodeClass = 'whitespace-nowrap';

export const countryRootClass = 'flex self-stretch';
