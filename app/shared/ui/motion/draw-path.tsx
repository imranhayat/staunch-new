import type { ComponentProps } from 'react';

import { cn } from '@/shared/lib/utils';

import { delayStyle } from './utils';

export type DrawPathProps = Omit<ComponentProps<'path'>, 'pathLength' | 'style'> & {
  /** Delay in ms before the stroke starts drawing. */
  delay?: number;
};

/** An SVG path whose stroke draws itself (check mark, ring arc). The length is normalised, so any path works. */
export function DrawPath({ className, delay, ...props }: DrawPathProps) {
  return (
    <path
      className={cn('mo-draw', className)}
      pathLength={1}
      style={delayStyle(delay)}
      {...props}
    />
  );
}
