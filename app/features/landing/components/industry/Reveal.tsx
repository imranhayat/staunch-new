import type { ReactNode } from 'react';

import { Appear } from '@/shared/motion/reveal';

interface RevealProps {
  children: ReactNode;
  /** Seconds, to stagger cards that enter together. */
  delay?: number;
}

/** Feature-card entrance: the card rises 48px and fades in the first time it scrolls into view. */
export function Reveal({ children, delay = 0 }: RevealProps) {
  return (
    <Appear className="h-full" delay={delay} preset="lift" trigger="in-view">
      {children}
    </Appear>
  );
}
