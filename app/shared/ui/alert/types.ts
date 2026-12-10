import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react';

export const ALERT_VARIANTS = ['info', 'success', 'warning', 'danger', 'neutral', 'error'] as const;

export type AlertVariant =
  | 'info'
  | 'success'
  | 'warning'
  | 'danger'
  | 'neutral'
  /** @deprecated use "danger" */
  | 'error';

export type AlertTone = Exclude<AlertVariant, 'error'>;

export interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  /** Replaces the tone icon; `null` hides it. */
  icon?: ReactNode | null;
  variant?: AlertVariant;
}

export interface AlertTitleProps extends HTMLAttributes<HTMLParagraphElement> {
  children: ReactNode;
}

export interface AlertDescriptionProps extends HTMLAttributes<HTMLParagraphElement> {
  children: ReactNode;
}

export interface AlertActionProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
}

export interface AlertCloseProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children'
> {}
