import { cn } from '@/shared/lib/utils';

import {
  fontWeightClass,
  HEADING_VARIANTS,
  isLegacyVariant,
  isStyleVariant,
  lgSizeClass,
  mdSizeClass,
  sizeClass,
  smSizeClass,
  styleClass,
  variantSize,
  variantStyles,
  xlSizeClass,
} from './constants';
import type {
  TypographyFontWeight,
  TypographyLegacyVariant,
  TypographySize,
  TypographySizeScale,
  TypographyVariant,
} from './types';

export function getFontFamilyClass(variant?: TypographyLegacyVariant) {
  if (variant && HEADING_VARIANTS.has(variant)) {
    return 'font-heading';
  }

  return 'font-body';
}

export function getFontWeightClass(
  variant?: TypographyLegacyVariant,
  fontWeight?: TypographyFontWeight,
) {
  if (fontWeight) {
    return fontWeightClass[fontWeight];
  }

  if (variant && HEADING_VARIANTS.has(variant)) {
    return 'font-bold';
  }

  return 'font-regular';
}

export function getResolvedSize(
  variant?: TypographyLegacyVariant,
  size?: TypographySize | TypographySizeScale,
) {
  return size ?? (variant ? variantSize[variant] : 'base');
}

export function getSizeClassName(size: TypographySize | TypographySizeScale) {
  if (typeof size === 'string') {
    return sizeClass[size];
  }

  return cn(
    sizeClass[size.base],
    size.sm && smSizeClass[size.sm],
    size.md && mdSizeClass[size.md],
    size.lg && lgSizeClass[size.lg],
    size.xl && xlSizeClass[size.xl],
  );
}

export function getTypographyClassName(
  variant?: TypographyVariant,
  size?: TypographySize | TypographySizeScale,
  fontWeight?: TypographyFontWeight,
  className?: string,
) {
  if (isStyleVariant(variant)) {
    return cn(styleClass[variant], className);
  }

  const legacy = isLegacyVariant(variant) ? variant : undefined;
  const fontClass = legacy ? variantStyles[legacy] : getFontFamilyClass(legacy);
  const resolvedSize = getResolvedSize(legacy, size);

  return cn(
    fontClass,
    getSizeClassName(resolvedSize),
    getFontWeightClass(legacy, fontWeight),
    className,
  );
}
