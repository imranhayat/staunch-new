export const PROGRESS_CIRCLE_TONES = ['default', 'success', 'danger', 'importing'] as const;

export type ProgressCircleTone = (typeof PROGRESS_CIRCLE_TONES)[number];

export interface ProgressCircleProps {
  /** Arc length as a percentage, 0 to 100. */
  percent: number;
  tone?: ProgressCircleTone;
}
