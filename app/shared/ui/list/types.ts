import type { ComponentProps, ReactNode } from 'react';

export const LIST_ROW_VARIANTS = ['card', 'feed'] as const;

export const LIST_DOT_TONES = ['primary', 'danger', 'warning'] as const;

export const LIST_BODY_VARIANTS = ['cards', 'feed'] as const;

export type ListRowVariant = (typeof LIST_ROW_VARIANTS)[number];

export type ListDotTone = (typeof LIST_DOT_TONES)[number];

export type ListBodyVariant = (typeof LIST_BODY_VARIANTS)[number];

export type ListProps = ComponentProps<'div'>;

export type ListHeadProps = ComponentProps<'div'>;

export interface ListBodyProps extends ComponentProps<'div'> {
  /** Render the single child (for example a `ul`) instead of a `div`. */
  asChild?: boolean;
  /** `cards` keeps each row as its own card (default). `feed` is one card holding flat rows. */
  variant?: ListBodyVariant;
}

export interface ListRowProps extends ComponentProps<'div'> {
  /** Render the single child (an `a`, `li`, `button`...) instead of a `div`. */
  asChild?: boolean;
  /** Sets `data-state="selected"` and `aria-current`. `aria-selected` passed by the caller styles the same way. */
  selected?: boolean;
  /** Feed rows only: bold text and a filled dot. Read rows stay quiet. */
  unread?: boolean;
  /** `card` is the default row card. `feed` is a flat row inside a `ListBody variant="feed"`. */
  variant?: ListRowVariant;
}

export type ListRowMainProps = ComponentProps<'span'>;

export type ListRowTitleProps = ComponentProps<'span'>;

export type ListRowSubProps = ComponentProps<'span'>;

export type ListRowMetaProps = ComponentProps<'span'>;

export type ListRowGoProps = ComponentProps<'svg'>;

export interface ListRowDotProps extends ComponentProps<'span'> {
  /** Accessible name while the row is unread. */
  label?: string;
  /** Colour of the unread dot: primary by default, or the alert's severity. */
  tone?: ListDotTone;
}

export type ListRowWhoProps = ComponentProps<'span'>;

export type ListRowNameProps = ComponentProps<'span'>;

export interface ListRowMessageProps extends Omit<ComponentProps<'span'>, 'children'> {
  children: ReactNode;
  /** Bold lead-in before the message (for example "Order rejected"). */
  subject?: ReactNode;
}

export interface ListRowEndProps extends ComponentProps<'span'> {
  /** Icon buttons that replace the time while the row is hovered or holds focus. The caller owns what they do. */
  actions?: ReactNode;
}
