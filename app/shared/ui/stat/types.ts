import type { HTMLAttributes, ReactNode } from 'react';

export type StatTileTone = 'brand' | 'success' | 'warning' | 'danger';

export interface StatProps extends HTMLAttributes<HTMLDivElement> {
  foot?: ReactNode;
  label: ReactNode;
  value: ReactNode;
}

export type StatTilesProps = HTMLAttributes<HTMLDivElement>;

export interface StatTileProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  icon: ReactNode;
  label: ReactNode;
  /** One short line under the number. */
  note?: ReactNode;
  tone?: StatTileTone;
  value: ReactNode;
}
