import { summaryHeadTitleClass } from './constants';
import type { SummaryCardHeadProps } from './types';
import { getSummaryCardHeadClassName } from './utils';

export function SummaryCardHead({ action, className, title, ...props }: SummaryCardHeadProps) {
  return (
    <div
      {...props}
      className={getSummaryCardHeadClassName(className)}
      data-slot="summary-card-head"
    >
      <h3 className={summaryHeadTitleClass}>{title}</h3>
      {action}
    </div>
  );
}
