import { motion, useInView } from 'motion/react';
import { type ReactNode, useEffect, useRef, useState } from 'react';

import { cn } from '@/shared/lib/utils';
import { useReducedMotion } from '@/shared/ui/motion';

export type SlotCycleSlot = {
  /** Item height in px. */
  height: number;
  /** Item opacity at rest in this slot. */
  opacity: number;
  /** Classes applied while an item sits in this slot (its width, padding, text size). */
  className?: string;
};

export type SlotCycleProps<T> = {
  items: readonly T[];
  /** One entry per visible position, top to bottom. Must be the same length as `items`. */
  slots: readonly SlotCycleSlot[];
  /** Pixels between slots. */
  gap?: number;
  /** Milliseconds between moves. */
  intervalMs?: number;
  getKey: (item: T) => string;
  renderItem: (item: T, slotIndex: number) => ReactNode;
  /** Slot index whose item is exposed as `aria-current`. */
  currentSlot?: number;
  label: string;
  className?: string;
  /** Classes shared by every item (shape, colours, shadow). */
  itemClassName?: string;
};

const EASE = [0.65, 0, 0.35, 1] as const;

/**
 * Items that step through a fixed set of slots, each slot with its own size and opacity, so a list
 * keeps a prominent row that changes every few seconds (catalog name: slot-cycle). The item leaving the
 * top fades back in at the bottom. Runs only while on screen; still under reduced motion.
 */
export function SlotCycle<T>({
  className,
  currentSlot,
  gap = 6,
  getKey,
  intervalMs = 2200,
  itemClassName,
  items,
  label,
  renderItem,
  slots,
}: SlotCycleProps<T>) {
  const ref = useRef<HTMLUListElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduced = useReducedMotion();
  // An ever-increasing tick: a wrapped item is only detectable once at least one move has happened.
  const [tick, setTick] = useState(0);
  const count = items.length;
  const step = tick % count;

  useEffect(() => {
    if (!inView || reduced) return;
    const timer = window.setInterval(() => setTick((value) => value + 1), intervalMs);
    return () => window.clearInterval(timer);
  }, [inView, intervalMs, reduced]);

  const tops = slots.reduce<number[]>((acc, _slot, index) => {
    const previous = slots[index - 1];
    acc.push(previous ? acc[index - 1]! + previous.height + gap : 0);
    return acc;
  }, []);
  const listHeight = tops[tops.length - 1]! + slots[slots.length - 1]!.height;

  return (
    <ul
      aria-label={label}
      className={cn('relative', className)}
      ref={ref}
      style={{ height: listHeight }}
    >
      {items.map((item, index) => {
        const slotIndex = (index - step + count) % count;
        const slot = slots[slotIndex]!;
        const wrapped = tick > 0 && slotIndex === count - 1;

        return (
          <motion.li
            animate={{
              opacity: wrapped ? [0, 0, slot.opacity] : slot.opacity,
              y: tops[slotIndex],
            }}
            aria-current={slotIndex === currentSlot ? 'true' : undefined}
            className={cn(
              'absolute top-0 left-1/2 -translate-x-1/2 transition-[width,height,padding,gap,font-size,box-shadow] duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none',
              itemClassName,
              slot.className,
            )}
            initial={false}
            key={getKey(item)}
            transition={
              wrapped
                ? { opacity: { duration: 0.8, times: [0, 0.4, 1] }, y: { duration: 0 } }
                : { duration: 0.7, ease: EASE }
            }
          >
            {renderItem(item, slotIndex)}
          </motion.li>
        );
      })}
    </ul>
  );
}
