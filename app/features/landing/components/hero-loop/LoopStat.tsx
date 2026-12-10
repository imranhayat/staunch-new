import type { ReactNode } from 'react';

import { cn } from '@/shared/lib/utils';

interface LoopStatProps {
  className?: string;
  label: string;
  value: ReactNode;
}

export function LoopStat({ className, label, value }: LoopStatProps) {
  return (
    <div className="absolute top-6 left-6 flex flex-col">
      <span className="font-site-stat text-body-base font-medium text-fg-inverse">{label}</span>
      <span className={cn('font-site-stat-narrow text-site-stat font-bold', className)}>
        {value}
      </span>
    </div>
  );
}
