import type { HTMLAttributes, ReactNode } from 'react';

/** @deprecated use `padding`: default is 20, sm is 12, lg is 24. */
export type CardSize = 'default' | 'sm' | 'lg';

export type CardPadding = 'sm' | 'md' | 'lg';

/** The DS removed the shadow from every card, so `flat` and `default` look the same. */
export type CardVariant = 'default' | 'flat';

export type CardTone = 'default' | 'danger';

export type CardMediaVariant = 'cover' | 'icon';

export interface CardProps extends HTMLAttributes<HTMLElement> {
  /** Render the child element (`a`, `button`) as the card. Pass `interactive` for the hover, pressed and focus states. */
  asChild?: boolean;
  /** Hover, pressed and focus states. On a `div` it also gets `role="button"` and `tabIndex={0}`. */
  interactive?: boolean;
  padding?: CardPadding;
  /** @deprecated use `padding`. */
  size?: CardSize;
  tone?: CardTone;
  variant?: CardVariant;
}

export interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
}

export interface CardHeaderTextProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
}

export interface CardTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  children: ReactNode;
}

export interface CardDescriptionProps extends HTMLAttributes<HTMLParagraphElement> {
  children: ReactNode;
}

export interface CardActionProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
}

export interface CardMediaProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  variant?: CardMediaVariant;
}

export interface CardContentProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
}

export interface CardFooterProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
}

export interface CardFooterActionsProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
}
