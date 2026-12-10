import { summaryMainSubClass, summaryMainTitleClass } from './constants';
import type { SummaryRowMainProps } from './types';
import { getSummaryRowMainClassName } from './utils';

export function SummaryRowMain({ className, sub, title, ...props }: SummaryRowMainProps) {
  return (
    <div {...props} className={getSummaryRowMainClassName(className)} data-slot="summary-row-main">
      <span className={summaryMainTitleClass}>{title}</span>
      {sub ? <span className={summaryMainSubClass}>{sub}</span> : null}
    </div>
  );
}
