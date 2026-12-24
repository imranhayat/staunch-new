export type StatAccent = 'violet' | 'blue' | 'orange' | 'magenta';
export type StatChartKind = 'area' | 'wave' | 'curve' | 'bars';

export interface OutcomeStat {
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
