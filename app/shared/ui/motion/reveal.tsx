import { cn } from '@/shared/lib/utils';

import type { RevealProps, RevealVariant } from './types';
import { delayStyle } from './utils';

const REVEAL_CLASS: Record<RevealVariant, string> = {
  fade: 'enter-fade',
  rise: 'enter-rise',
  slide: 'enter-slide',
  pop: 'enter-pop',
  scale: 'enter-scale',
};

/** Entrance for one block inside a card or panel (a badge, a note). Not for whole pages: layouts own those. */
export function Reveal({
  as: Tag = 'div',
  children,
  className,
  delay,
  variant = 'rise',
}: RevealProps) {
  return (
    <Tag className={cn(REVEAL_CLASS[variant], className)} style={delayStyle(delay)}>
      {children}
    </Tag>
  );
}
