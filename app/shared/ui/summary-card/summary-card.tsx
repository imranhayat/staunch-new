import type { SummaryCardProps } from './types';
import { getSummaryCardClassName } from './utils';

/** A titled card of short rows split by hairlines. White with a subtle edge, so it also works on the glass panel. */
export function SummaryCard({ className, ...props }: SummaryCardProps) {
  return <div {...props} className={getSummaryCardClassName(className)} data-slot="summary-card" />;
}
