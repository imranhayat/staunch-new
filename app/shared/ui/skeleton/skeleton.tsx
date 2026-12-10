import type { ComponentProps } from 'react';

import { cn } from '@/shared/lib/utils';

export type SkeletonShape = 'block' | 'text' | 'circle';

const BASE_CLASS = [
  '[--_pulse:1600ms] block rounded-md bg-bg-muted',
  String.raw`animate-[\_pulse_var(--_pulse)_var(--ease-standard)_infinite]`,
].join(' ');

const SHAPE_CLASS: Record<SkeletonShape, string> = {
  block: '',
  text: 'h-3 rounded-xs',
  circle: 'size-control-md rounded-full',
};

/** Placeholder block. Set the width with a class or style; `text` is 12 high, `circle` is 40. */
function Skeleton({
  className,
  shape = 'block',
  ...props
}: ComponentProps<'div'> & { shape?: SkeletonShape }) {
  return (
    <div
      className={cn(BASE_CLASS, SHAPE_CLASS[shape], className)}
      data-shape={shape}
      data-shimmer=""
      data-slot="skeleton"
      {...props}
    />
  );
}

export { Skeleton };
