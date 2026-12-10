import { cn } from '@/shared/lib/utils';

import { delayStyle } from './utils';

export type GrowBarProps = {
  className?: string;
  /** Delay in ms before the bar starts growing. */
  delay?: number;
  /** Fill, 0 to 100. */
  value: number;
};

/** The fill of a progress bar that grows from the left on enter. Put it inside a track that clips overflow. */
export function GrowBar({ className, delay, value }: GrowBarProps) {
  return (
    <div
      className={cn('mo-grow-x h-full rounded-full bg-bg-primary', className)}
      style={delayStyle(delay, { width: `${Math.min(100, Math.max(0, value))}%` })}
    />
  );
}
