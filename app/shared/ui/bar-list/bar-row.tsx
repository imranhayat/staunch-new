import { barFillClass, barTrackClass, barValueClass } from './constants';
import type { BarRowProps } from './types';
import { getBarFillStyle, getBarRowClassName } from './utils';

export function BarRow({ className, label, percent, value, ...props }: BarRowProps) {
  return (
    <div {...props} className={getBarRowClassName(className)} data-slot="bar-row">
      <span>{label}</span>
      <span className={barTrackClass}>
        <span className={barFillClass} style={getBarFillStyle(percent)} />
      </span>
      <b className={barValueClass}>{value}</b>
    </div>
  );
}
