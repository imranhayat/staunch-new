import type { ComponentProps, ReactNode } from 'react';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'tonal'
  | 'ghost'
  | 'danger'
  | 'tertiary'
  /** Marketing-site buttons (Inter Tight, uppercase, DM Mono digits). Meant for `[data-site]` pages. */
  | 'site-primary'
  | 'site-glass'
  | 'site-white'
  | 'site-outline'
  | 'site-soft'
  /** Same look as "primary"; the default variant. */
  | 'default'
  /** Same look as "secondary". */
  | 'outline'
  /** Text-link look kept for existing callers; the Design System has no link button. */
  | 'link';

export type ButtonSize =
  | 'sm'
  | 'md'
  | 'lg'
  /** Legacy 56px size, still the default. The Design System stops at "lg" (48px). */
  | 'xl';

export type ButtonIconSize =
  | 'icon-sm'
  | 'icon-md'
  | 'icon-lg'
  /** Legacy 56px square size. The Design System stops at "icon-lg" (48px). */
  | 'icon-xl';

export type ButtonSizeValue = ButtonSize | ButtonIconSize;

/** Variants and sizes after legacy names are mapped to the Design System look. */
export type ButtonSiteVariant =
  'site-primary' | 'site-glass' | 'site-white' | 'site-outline' | 'site-soft';
export type ButtonDsVariant =
  'primary' | 'secondary' | 'tonal' | 'ghost' | 'danger' | 'tertiary' | ButtonSiteVariant;
export type ButtonDsSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ComponentProps<'button'> {
  asChild?: boolean;
  /** Full-width button. */
  block?: boolean;
  /** Shows three dots in place of the content and ignores clicks while a task runs. */
  busy?: boolean;
  children: ReactNode;
  /** Success layer (for example "Patient added") that slides over the button. */
  done?: ReactNode;
  /** Slides the done layer out through the top (set about 2.5s after `done` appears). */
  doneOut?: boolean;
  /** Draws `leftIcon` on a lilac chip. Meant for the primary button. */
  iconChip?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  size?: ButtonSizeValue;
  variant?: ButtonVariant;
}
