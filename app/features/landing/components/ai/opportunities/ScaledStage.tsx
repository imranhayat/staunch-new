import type { ReactNode } from 'react';

import { cn } from '@/shared/lib/utils';

interface ScaledStageProps {
  children: ReactNode;
  className?: string;
  height: number;
  width: number;
}

/**
 * A mini product UI laid out at its design size, then scaled to the width of the box it sits in
 * (never above 1), so the layout keeps its proportions instead of reflowing.
 */
export function ScaledStage({ children, className, height, width }: ScaledStageProps) {
  return (
    <div
      className={cn('@container relative mx-auto w-full', className)}
      style={{ aspectRatio: `${width} / ${height}`, maxWidth: width }}
    >
      <div
        className="absolute top-0 left-0 origin-top-left"
        style={{ height, scale: `tan(atan2(100cqw, ${width}px))`, width }}
      >
        {children}
      </div>
    </div>
  );
}
