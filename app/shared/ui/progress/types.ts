import type { HTMLAttributes, ReactNode } from 'react';

import type { LabelDirection } from '@/shared/ui/label';

export const PROGRESS_TYPES = ['linear', 'circular'] as const;

export type ProgressType = (typeof PROGRESS_TYPES)[number];

export const PROGRESS_DIRECTIONS = ['horizontal', 'vertical'] as const;

export type ProgressDirection = (typeof PROGRESS_DIRECTIONS)[number];

export type ProgressSize = 'sm' | 'md';

export type ProgressTone = 'default' | 'success' | 'danger' | 'importing';

export interface ProgressProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  direction?: ProgressDirection;
  /** Linear only: a looping bar with no value. */
  indeterminate?: boolean;
  label?: ReactNode;
  labelDescription?: ReactNode;
  labelDirection?: LabelDirection;
  max?: number;
  min?: number;
  /** sm is 4 high, md is 8. */
  size?: ProgressSize;
  /** success for a finished or healthy bar, danger for over-limit, importing for the accent gradient of an import run. */
  tone?: ProgressTone;
  type?: ProgressType;
  value?: number;
  valueLabel?: ReactNode;
  valueLabelDescription?: ReactNode;
  valueLabelDirection?: LabelDirection;
  valueLabelMuted?: boolean;
}
