import type { JSX } from 'react';

import type {
  TypographyFontWeight,
  TypographyLegacyVariant,
  TypographySize,
  TypographyStyle,
  TypographyVariant,
} from './types';

export const HEADING_VARIANTS = new Set<TypographyLegacyVariant>([
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
]);

export const variantStyles: Record<TypographyLegacyVariant, string> = {
  h1: 'font-heading',
  h2: 'font-heading',
  h3: 'font-heading',
  h4: 'font-heading',
  h5: 'font-heading',
  h6: 'font-heading',
  body1: 'font-body',
  body2: 'font-body',
  body3: 'font-body',
  caption: 'font-body',
  footer: 'font-body',
};

export const variantSize: Record<TypographyLegacyVariant, TypographySize> = {
  h1: '6xl',
  h2: '5xl',
  h3: '4xl',
  h4: '3xl',
  h5: '2xl',
  h6: 'xl',
  body1: 'lg',
  body2: 'base',
  body3: 'sm',
  caption: 'xs',
  footer: 'xxs',
};

export const variantMapping: Record<TypographyLegacyVariant, keyof JSX.IntrinsicElements> = {
  h1: 'h1',
  h2: 'h2',
  h3: 'h3',
  h4: 'h4',
  h5: 'h5',
  h6: 'h6',
  body1: 'p',
  body2: 'p',
  body3: 'p',
  caption: 'span',
  footer: 'p',
};

export const fontWeightClass: Record<TypographyFontWeight, string> = {
  regular: 'font-regular',
  medium: 'font-medium',
  semibold: 'font-semibold',
  bold: 'font-bold',
};

export const sizeClass: Record<TypographySize, string> = {
  xxs: 'text-xxs',
  xs: 'text-body-sm',
  sm: 'text-body-base',
  base: 'text-body-lg',
  lg: 'text-heading-sm',
  xl: 'text-heading-md',
  '2xl': 'text-heading-lg',
  '3xl': 'text-3xl',
  '4xl': 'text-4xl',
  '5xl': 'text-5xl',
  '6xl': 'text-6xl',
  '7xl': 'text-7xl',
  '8xl': 'text-8xl',
  '9xl': 'text-9xl',
};

export const smSizeClass: Record<TypographySize, string> = {
  xxs: 'sm:text-xxs',
  xs: 'sm:text-body-sm',
  sm: 'sm:text-body-base',
  base: 'sm:text-body-lg',
  lg: 'sm:text-heading-sm',
  xl: 'sm:text-heading-md',
  '2xl': 'sm:text-heading-lg',
  '3xl': 'sm:text-3xl',
  '4xl': 'sm:text-4xl',
  '5xl': 'sm:text-5xl',
  '6xl': 'sm:text-6xl',
  '7xl': 'sm:text-7xl',
  '8xl': 'sm:text-8xl',
  '9xl': 'sm:text-9xl',
};

export const mdSizeClass: Record<TypographySize, string> = {
  xxs: 'md:text-xxs',
  xs: 'md:text-body-sm',
  sm: 'md:text-body-base',
  base: 'md:text-body-lg',
  lg: 'md:text-heading-sm',
  xl: 'md:text-heading-md',
  '2xl': 'md:text-heading-lg',
  '3xl': 'md:text-3xl',
  '4xl': 'md:text-4xl',
  '5xl': 'md:text-5xl',
  '6xl': 'md:text-6xl',
  '7xl': 'md:text-7xl',
  '8xl': 'md:text-8xl',
  '9xl': 'md:text-9xl',
};

export const lgSizeClass: Record<TypographySize, string> = {
  xxs: 'lg:text-xxs',
  xs: 'lg:text-body-sm',
  sm: 'lg:text-body-base',
  base: 'lg:text-body-lg',
  lg: 'lg:text-heading-sm',
  xl: 'lg:text-heading-md',
  '2xl': 'lg:text-heading-lg',
  '3xl': 'lg:text-3xl',
  '4xl': 'lg:text-4xl',
  '5xl': 'lg:text-5xl',
  '6xl': 'lg:text-6xl',
  '7xl': 'lg:text-7xl',
  '8xl': 'lg:text-8xl',
  '9xl': 'lg:text-9xl',
};

export const xlSizeClass: Record<TypographySize, string> = {
  xxs: 'xl:text-xxs',
  xs: 'xl:text-body-sm',
  sm: 'xl:text-body-base',
  base: 'xl:text-body-lg',
  lg: 'xl:text-heading-sm',
  xl: 'xl:text-heading-md',
  '2xl': 'xl:text-heading-lg',
  '3xl': 'xl:text-3xl',
  '4xl': 'xl:text-4xl',
  '5xl': 'xl:text-5xl',
  '6xl': 'xl:text-6xl',
  '7xl': 'xl:text-7xl',
  '8xl': 'xl:text-8xl',
  '9xl': 'xl:text-9xl',
};

/** One class per DS type style: size and line height from `typography.css`, weight per the DS token. */
export const styleClass: Record<TypographyStyle, string> = {
  display: 'text-display font-bold',
  'heading-lg': 'text-heading-lg font-semibold',
  'heading-md': 'text-heading-md font-semibold',
  'heading-sm': 'text-heading-sm font-semibold',
  'body-lg': 'text-body-lg font-regular',
  'body-base': 'text-body-base font-regular',
  'body-sm': 'text-body-sm font-regular',
  'label-lg': 'text-body-lg font-medium',
  'label-base': 'text-body-base font-medium',
  'label-sm': 'text-body-sm font-medium',
  'label-13': 'text-body-sm font-medium',
  'body-13': 'text-body-base font-regular',
  badge: 'text-body-sm font-medium',
  overline: 'text-body-sm font-semibold',
  code: 'text-body-base font-regular font-mono',
};

export const styleMapping: Record<TypographyStyle, keyof JSX.IntrinsicElements> = {
  display: 'h1',
  'heading-lg': 'h2',
  'heading-md': 'h3',
  'heading-sm': 'h4',
  'body-lg': 'p',
  'body-base': 'p',
  'body-sm': 'p',
  'label-lg': 'span',
  'label-base': 'span',
  'label-sm': 'span',
  'label-13': 'span',
  'body-13': 'p',
  badge: 'span',
  overline: 'span',
  code: 'code',
};

export function isStyleVariant(variant: TypographyVariant | undefined): variant is TypographyStyle {
  return variant !== undefined && variant in styleClass;
}

export function isLegacyVariant(
  variant: TypographyVariant | undefined,
): variant is TypographyLegacyVariant {
  return variant !== undefined && !(variant in styleClass);
}
