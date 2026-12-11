import { motion, useScroll, useTransform } from 'motion/react';
import { createRef, type ReactNode, type RefObject, useMemo } from 'react';

import { cn } from '@/shared/lib/utils';
import { useReducedMotion } from '@/shared/ui/motion';

import type { StackCardItem } from './stack-cards';

export type RecedeBehind = {
  /** Opacity of the dark veil once the next card fully covers this one. */
  dim: number;
  /** Scale of the covered card. */
  scale: number;
  /** Vertical travel in px of the covered card (negative rises). */
  y: number;
};

export type RecedeStackProps = {
  items: StackCardItem[];
  /** Sticky offset of each card. Default: each card pins 20px lower than the one before. */
  stickyTop?: (index: number) => string | number;
  /** How far a covered card recedes. */
  behind?: RecedeBehind;
  /** Corner radius class of the dark veil, to match the cards. */
  veilClassName?: string;
  className?: string;
};

const DEFAULT_BEHIND: RecedeBehind = { dim: 0.6, scale: 0.88, y: -36 };
const defaultStickyTop = (index: number) => 24 + index * 20;

type ItemProps = {
  behind: RecedeBehind;
  children: ReactNode;
  next?: RefObject<HTMLDivElement | null>;
  self: RefObject<HTMLDivElement | null>;
  top: string | number;
  veilClassName?: string;
};

function RecedeItem({ behind, children, next, self, top, veilClassName }: ItemProps) {
  // While the next card travels from the bottom of the screen to its pinned spot, this one recedes.
  const { scrollYProgress } = useScroll({ offset: ['start end', 'start start'], target: next });
  const active = next ? 1 : 0;
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1 - (1 - behind.scale) * active]);
  const y = useTransform(scrollYProgress, [0, 1], [0, behind.y * active]);
  // Derived from the scale rather than the scroll value: motion hands scroll-linked opacity to a native
  // scroll timeline, which never ran against these sticky targets.
  const dim = useTransform(scale, [1, behind.scale], [0, behind.dim]);

  return (
    <div className="sticky" ref={self} style={{ top }}>
      <motion.div className="relative origin-top" style={{ scale, y }}>
        {children}
        <motion.span
          aria-hidden
          className={cn('pointer-events-none absolute inset-0 bg-site-recede-dim', veilClassName)}
          style={{ opacity: dim }}
        />
      </motion.div>
    </div>
  );
}

/**
 * Sticky stack where the card underneath recedes instead of tilting away (catalog name: recede-stack):
 * as the next card slides over, the one beneath shrinks, rises and darkens. Cards stay in flow, so the
 * page needs no spacer. Needs the window to scroll; a clipping ancestor breaks `position: sticky`
 * (`overflow-x: clip` is fine). Plain stacked cards under reduced motion.
 */
export function RecedeStack({
  behind = DEFAULT_BEHIND,
  className,
  items,
  stickyTop = defaultStickyTop,
  veilClassName,
}: RecedeStackProps) {
  const reduced = useReducedMotion();
  const count = items.length;
  const refs = useMemo(
    () => Array.from({ length: count }, () => createRef<HTMLDivElement>()),
    [count],
  );

  if (reduced) {
    return (
      <div className={className}>
        {items.map((item) => (
          <div key={item.id}>{item.content}</div>
        ))}
      </div>
    );
  }

  return (
    <div className={className}>
      {items.map((item, index) => (
        <RecedeItem
          behind={behind}
          key={item.id}
          next={refs[index + 1]}
          self={refs[index]!}
          top={stickyTop(index)}
          veilClassName={veilClassName}
        >
          {item.content}
        </RecedeItem>
      ))}
    </div>
  );
}
