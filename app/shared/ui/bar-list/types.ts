import type { HTMLAttributes, ReactNode } from 'react';

export type BarListProps = HTMLAttributes<HTMLDivElement>;

export interface BarRowProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  label: ReactNode;
  /** Bar length, 0 to 100. */
  percent: number;
  value: ReactNode;
}
