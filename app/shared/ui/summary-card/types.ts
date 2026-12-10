import type { HTMLAttributes, ReactNode } from 'react';

export interface SummaryCardProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
}

export interface SummaryCardHeadProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** A count badge or a "View all" link. */
  action?: ReactNode;
  title: ReactNode;
}

export interface SummaryRowProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
}

export interface SummaryRowMainProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  sub?: ReactNode;
  title: ReactNode;
}
