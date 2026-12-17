import { motion, useScroll, useTransform } from 'motion/react';
import { createRef, type ReactNode, type RefObject, useMemo } from 'react';

import { cn } from '@/shared/lib/utils';
import { useReducedMotion } from '@/shared/ui/motion';

export type RecedeStackItem = {
  /** Stable key for the card. */
  id: string;
  content: ReactNode;
};

export type RecedeBehind = {
  /** Opacity of the dark veil once the next card fully covers this one. 0 leaves out the veil. */
  dim: number;
  /** Scale of the covered card. */
  scale: number;
  /** Vertical travel in px of the covered card (negative rises). */
  y: number;
  /** Tilt in degrees of the covered card (0 when left out). */
  rotate?: number;
  /** Share of its opacity the covered card loses (0 when left out, 1 fades it out). */
  fade?: number;
};

/** `recede` shrinks, rises and darkens the covered card; `tilt` shrinks, tilts and fades it away. */
export type RecedeLook = 'recede' | 'tilt';

export type RecedeStackProps = {
  items: RecedeStackItem[];
  /** Sticky offset of each card. Default: each card pins 20px lower than the one before. */
  stickyTop?: (index: number) => string | number;
  /** Preset for how a covered card leaves. Default `recede`. */
  look?: RecedeLook;
  /** Overrides for the preset: how far a covered card recedes. */
  behind?: Partial<RecedeBehind>;
  /** Corner radius class of the dark veil, to match the cards. */
  veilClassName?: string;
  className?: string;
};

const LOOKS: Record<RecedeLook, RecedeBehind> = {
  recede: { dim: 0.6, scale: 0.88, y: -36 },
  tilt: { dim: 0, fade: 1, rotate: 10, scale: 0.3, y: 0 },
};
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
  const rotate = useTransform(scrollYProgress, [0, 1], [0, (behind.rotate ?? 0) * active]);
  // Derived from the scale rather than the scroll value: motion hands scroll-linked opacity to a native
  // scroll timeline, which never ran against these sticky targets.
  const shrinks = behind.scale < 1;
  const dim = useTransform(scale, shrinks ? [1, behind.scale] : [1, 0], [
    0,
    shrinks ? behind.dim : 0,
  ]);
  const opacity = useTransform(scale, shrinks ? [1, behind.scale] : [1, 0], [
    1,
    shrinks ? 1 - (behind.fade ?? 0) : 1,
  ]);

  return (
    <div className="sticky" ref={self} style={{ top }}>
      <motion.div className="relative origin-top" style={{ opacity, rotate, scale, y }}>
        {children}
        {behind.dim > 0 ? (
          <motion.span
            aria-hidden
            className={cn('pointer-events-none absolute inset-0 bg-black', veilClassName)}
            style={{ opacity: dim }}
          />
        ) : null}
      </motion.div>
    </div>
  );
}

/**
 * Sticky stack: as the next card slides over, the one beneath leaves. The
 * `recede` look shrinks, rises and darkens it; the `tilt` look shrinks, tilts and fades it away. Cards stay in flow, so the
 * page needs no spacer. Needs the window to scroll; a clipping ancestor breaks `position: sticky`
 * (`overflow-x: clip` is fine). Plain stacked cards under reduced motion.
 */
export function RecedeStack({
  behind: overrides,
  className,
  items,
  look = 'recede',
  stickyTop = defaultStickyTop,
  veilClassName,
}: RecedeStackProps) {
  const reduced = useReducedMotion();
  const behind = { ...LOOKS[look], ...overrides };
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
