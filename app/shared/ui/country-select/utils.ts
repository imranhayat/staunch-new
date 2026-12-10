import { type Country, getCountryCallingCode } from 'react-phone-number-input';

import { cn } from '@/shared/lib/utils';

import {
  callingCodeClass,
  flagClass,
  flagSizeClass,
  prefixClass,
  prefixSizeClass,
} from './constants';
import type { CountrySelectSize } from './types';

export function getPrefixClassName(size: CountrySelectSize, className?: string) {
  return cn(prefixClass, prefixSizeClass[size], className);
}

export function getFlagClassName(size: CountrySelectSize, className?: string) {
  return cn(flagClass, flagSizeClass[size], className);
}

export function getCallingCodeClassName(className?: string) {
  return cn(callingCodeClass, className);
}

export function getCallingCodeLabel(country?: string) {
  if (!country) {
    return '';
  }

  try {
    return `+${getCountryCallingCode(country as Country)}`;
  } catch {
    return '';
  }
}

export function getFlagSrc(country?: string) {
  if (!country) {
    return undefined;
  }

  return `/images/country-flags/${country.toLowerCase()}.svg`;
}
