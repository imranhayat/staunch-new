import type { SummaryRowProps } from './types';
import { getSummaryRowClassName } from './utils';

/** Avatars, badges, buttons and icons that are direct children keep their size. */
export function SummaryRow({ className, ...props }: SummaryRowProps) {
  return <div {...props} className={getSummaryRowClassName(className)} data-slot="summary-row" />;
}
