import type { Country } from 'react-phone-number-input';

export const DEFAULT_PHONE_COUNTRY: Country = 'US';
export const DEFAULT_ALLOWED_COUNTRIES: Country[] = [DEFAULT_PHONE_COUNTRY];

export {
  callingCodeClass,
  COUNTRY_MENU_MIN_WIDTH,
  countryRootClass,
  flagSizeClass,
  prefixClass,
  prefixSizeClass,
} from '@/shared/ui/country-select/constants';
