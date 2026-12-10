import type { ReactNode } from 'react';

import { cn } from '@/shared/lib/utils';

interface RimCardProps {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
}

/** Frosted feature card: 1px grey rim, 4px translucent padding and a clipped inner surface. */
export function RimCard({ children, className, innerClassName }: RimCardProps) {
  return (
    <div
      className={cn(
        'relative isolate flex flex-col rounded-site-rim border border-site-rim bg-site-rim-fill p-1 backdrop-blur-site-card',
        'transition-colors duration-slow ease-standard hover:border-site-rim-hover motion-reduce:transition-none',
        className,
      )}
    >
      <div className={cn('relative flex-1 overflow-hidden rounded-site-card', innerClassName)}>
        {children}
      </div>
    </div>
  );
}
