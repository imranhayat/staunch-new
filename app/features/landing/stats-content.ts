export interface Stat {
  label: string;
  /** Text before the figure. */
  prefix?: string;
  /** Text after the figure, before the accent "+". */
  suffix?: string;
  /** Final figure the counter reaches. */
  value: number;
}

export const STATS_COPY = {
  accent: 'Staunch?',
  lead: 'Why',
} as const;

export const STATS: readonly Stat[] = [
  { label: 'HealthTech Products Shipped.', value: 15 },
  { label: 'Awards & Features', value: 5 },
  { label: 'Monthly Active Users Across All Products', suffix: 'K', value: 100 },
  { label: 'Raised by Clients', prefix: '$', suffix: 'M', value: 50 },
];
