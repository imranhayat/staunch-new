import { createRef, type ReactNode, useMemo } from 'react';

import { cn } from '@/shared/lib/utils';

import { StackCard } from './stack-card';
import type { StackCardCovered } from './use-stack-card-exit';

export interface StackCardItem {
  /** Stable key for the card. */
  id: string;
  content: ReactNode;
}

export interface StackCardsProps {
  items: StackCardItem[];
  /** Sticky offset in px: one number for all cards, or a function of the card index. Default 50, then 25 more per card. */
  stickyTop?: number | ((index: number) => number);
  /** Space below each card except the last. */
  spacingClassName?: string;
  /** Height classes of each card. */
  cardHeightClassName?: string;
  /** Classes for every sticky card element. */
  cardClassName?: string;
  /** Classes for every card's inner (scaling) element, e.g. radius and background. */
  cardBodyClassName?: string;
  /** Exit ranges, applied to every card. */
  covered?: StackCardCovered;
  className?: string;
}

const defaultStickyTop = (index: number) => 50 + index * 25;

/**
 * Sticky stacked cards: each card pins, then shrinks, tilts and fades as the next one slides over it
 * (catalog name: `stack-cards`). Wires each card's exit to the next card's sentinel for you.
 * Needs the page to scroll the window; a clipping or scrolling ancestor breaks `position: sticky`.
 */
export function StackCards({
  items,
  stickyTop = defaultStickyTop,
  spacingClassName,
  cardHeightClassName,
  cardClassName,
  cardBodyClassName,
  covered,
  className,
}: StackCardsProps) {
  const count = items.length;
  const sentinels = useMemo(
    () => Array.from({ length: count }, () => createRef<HTMLDivElement>()),
    [count],
  );
  const top = typeof stickyTop === 'function' ? stickyTop : () => stickyTop;

  return (
    <div className={cn('flex w-full flex-col', className)}>
      {items.map((item, index) => {
        const isLast = index === count - 1;
        const ownRef = sentinels[index];
        const nextRef = sentinels[index + 1] ?? ownRef;

        return (
          <StackCard
            bodyClassName={cardBodyClassName}
            className={cardClassName}
            covered={covered}
            exitScrollRef={nextRef}
            heightClassName={cardHeightClassName}
            index={index}
            isLast={isLast}
            key={item.id}
            scrollRef={ownRef}
            spacingClassName={isLast ? '' : spacingClassName}
            stickyTop={top(index)}
          >
            {item.content}
          </StackCard>
        );
      })}
    </div>
  );
}
