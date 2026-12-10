import type { ComponentProps, ReactNode } from 'react';

export interface DetailPanelProps extends ComponentProps<'aside'> {
  /** Slid in and visible (default). When false the panel fades out, slides 24px right and is `inert`. */
  open?: boolean;
}

export type DetailHeadProps = ComponentProps<'div'>;

export interface DetailTitleProps extends Omit<ComponentProps<'div'>, 'title'> {
  /** Sub line under the title. */
  description?: ReactNode;
  title: ReactNode;
}

export type DetailActionsProps = ComponentProps<'div'>;

export type DetailStatsProps = ComponentProps<'div'>;

export interface DetailStatProps extends Omit<ComponentProps<'div'>, 'children'> {
  label: ReactNode;
  value: ReactNode;
}

export interface DetailSectionProps extends Omit<ComponentProps<'section'>, 'title'> {
  title: ReactNode;
}

export type DetailFootProps = ComponentProps<'div'>;
