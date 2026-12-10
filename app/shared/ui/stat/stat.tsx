import { cn } from '@/shared/lib/utils';

import { statClass, statFootClass, statLabelClass, statValueClass } from './constants';
import type { StatProps } from './types';

/** Label, large number and an optional trend. Always put it inside a card. */
export function Stat({ className, foot, label, value, ...props }: StatProps) {
  return (
    <div {...props} className={cn(statClass, className)} data-slot="stat">
      <span className={statLabelClass} data-slot="stat-label">
        {label}
      </span>
      <span className={statValueClass} data-slot="stat-value">
        {value}
      </span>
      {foot ? (
        <div className={statFootClass} data-slot="stat-foot">
          {foot}
        </div>
      ) : null}
    </div>
  );
}
