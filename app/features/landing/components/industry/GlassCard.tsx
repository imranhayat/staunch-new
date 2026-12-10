import type { ReactNode } from 'react';

import { cn } from '@/shared/lib/utils';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
}

/** Card with a thin grey stroke and a 4px translucent rim around a clipped inner surface. */
export function GlassCard({ children, className, innerClassName }: GlassCardProps) {
  return (
    <div
      className={cn(
        'relative isolate rounded-site-glass-card border border-site-glass-card-stroke bg-site-glass-20 p-1 backdrop-blur-site-glass-card',
        className,
      )}
    >
      <div
        className={cn(
          'relative isolate size-full overflow-hidden rounded-site-glass-inner',
          innerClassName,
        )}
      >
        {children}
      </div>
    </div>
  );
}
