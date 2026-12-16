export type StatAccent = 'violet' | 'blue' | 'orange' | 'magenta';
export type StatChartKind = 'area' | 'wave' | 'curve' | 'bars';

export interface AiStat {
  accent: StatAccent;
  chart: StatChartKind;
  /** Text alternative for the chart drawing. */
  chartLabel: string;
  label: string;
  /** Text before the figure. */
  prefix?: string;
  /** Text after the figure, before the accent "+". */
  suffix?: string;
  title: string;
  /** Final figure the counter reaches. */
  value: number;
}

export const AI_STATS_COPY = {
  accent: 'Measurable Outcomes',
  id: 'ai-outcomes',
  lead: 'Engineered AI',
} as const;

export const AI_STATS: readonly AiStat[] = [
  {
    accent: 'violet',
    chart: 'area',
    chartLabel: 'Line chart rising steadily from left to right and levelling off.',
    label: 'AI platforms launched',
    title: 'Platforms',
    value: 15,
  },
  {
    accent: 'blue',
    chart: 'wave',
    chartLabel: 'Wave chart that dips, climbs to a peak in the middle, then falls away.',
    label: 'Annualized Client Sales',
    prefix: '$',
    suffix: 'M',
    title: 'Sales',
    value: 6,
  },
  {
    accent: 'orange',
    chart: 'curve',
    chartLabel: 'Curve chart that starts flat and rises steeply toward the right.',
    label: 'Funding raised by our clients',
    prefix: '$',
    suffix: 'M',
    title: 'Funding',
    value: 70,
  },
  {
    accent: 'magenta',
    chart: 'bars',
    chartLabel: 'Bar chart of nine bars growing taller from left to right.',
    label: 'Data, AI, and APIs integrated',
    title: 'Integrations',
    value: 20,
  },
];
