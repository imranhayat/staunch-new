import { createElement } from 'react';

import { isStyleVariant, styleMapping, variantMapping } from './constants';
import type { TypographyProps } from './types';
import { getTypographyClassName } from './utils';

export function Typography({
  as,
  children,
  className,
  fontWeight,
  size,
  variant,
  ...props
}: TypographyProps) {
  const Component =
    as ??
    (isStyleVariant(variant) ? styleMapping[variant] : variant ? variantMapping[variant] : 'p');

  return createElement(
    Component,
    {
      className: getTypographyClassName(variant, size, fontWeight, className),
      ...props,
    },
    children,
  );
}
