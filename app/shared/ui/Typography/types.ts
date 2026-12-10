import type { HTMLAttributes, JSX, ReactNode } from 'react';

export type TypographyLegacyVariant =
  'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'body1' | 'body2' | 'body3' | 'caption' | 'footer';

/** The Design System type styles (`t-display` ... `t-code`). Size, line height and weight come with the style. */
export type TypographyStyle =
  | 'display'
  | 'heading-lg'
  | 'heading-md'
  | 'heading-sm'
  | 'body-lg'
  | 'body-base'
  | 'body-sm'
  | 'label-lg'
  | 'label-base'
  | 'label-sm'
  | 'label-13'
  | 'body-13'
  | 'badge'
  | 'overline'
  | 'code';

/** The h1-h6, body1-3, caption and footer variants are the pre-Design-System scale. */
export type TypographyVariant = TypographyLegacyVariant | TypographyStyle;

export type TypographySize =
  | 'xxs'
  | 'xs'
  | 'sm'
  | 'base'
  | 'lg'
  | 'xl'
  | '2xl'
  | '3xl'
  | '4xl'
  | '5xl'
  | '6xl'
  | '7xl'
  | '8xl'
  | '9xl';

export type TypographyFontWeight = 'regular' | 'medium' | 'semibold' | 'bold';

export type TypographySizeScale = {
  base: TypographySize;
  sm?: TypographySize;
  md?: TypographySize;
  lg?: TypographySize;
  xl?: TypographySize;
};

export interface TypographyProps extends HTMLAttributes<HTMLElement> {
  as?: keyof JSX.IntrinsicElements;
  children: ReactNode;
  fontWeight?: TypographyFontWeight;
  size?: TypographySize | TypographySizeScale;
  variant?: TypographyVariant;
}
