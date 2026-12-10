import type { CSSProperties } from 'react';

import { cn } from '@/shared/lib/utils';

import { delayStyle } from './utils';

export type CountUpProps = {
  className?: string;
  /** Delay in ms before counting starts. */
  delay?: number;
  /** Whole number to count up to. */
  value: number;
};

/** A number that counts from 0 to `value`. The real value stays in the DOM for screen readers. */
export function CountUp({ className, delay, value }: CountUpProps) {
  const style = delayStyle(delay, { '--mo-to': value } as CSSProperties);

  return (
    <span className={cn('inline-block tabular-nums', className)}>
      <span className="sr-only">{value}</span>
      <span aria-hidden className="mo-count" style={style} />
    </span>
  );
}
