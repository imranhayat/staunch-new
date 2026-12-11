import { motion } from 'motion/react';
import { type ReactNode, type RefObject, useRef } from 'react';

import { cn } from '@/shared/lib/utils';
import { useReducedMotion } from '@/shared/ui/motion';

import { COVERED_OUTER, type StackCardCovered, useStackCardExit } from './use-stack-card-exit';

export interface StackCardProps {
  children: ReactNode;
  /** Position in the stack. Later cards sit above earlier ones. */
  index?: number;
  /** The last card is never covered, so it keeps its resting look. */
  isLast?: boolean;
  /** Distance in px from the top of the viewport where the card sticks. */
  stickyTop?: number;
  /** Height classes of the card. */
  heightClassName?: string;
  /** Space below the card (the scroll runway before the next one covers it). */
  spacingClassName?: string;
  /** Classes for the sticky card element. */
  className?: string;
  /** Classes for the inner element that scales, tilts and fades. */
  bodyClassName?: string;
  /** This card's own zero-height sentinel. Created for you when omitted. */
  scrollRef?: RefObject<HTMLDivElement | null>;
  /** Sentinel that drives this card's exit: the NEXT card's `scrollRef`. Defaults to its own. */
  exitScrollRef?: RefObject<HTMLDivElement | null>;
  /** Opacity, scale and rotate ranges of the exit. Defaults to `COVERED_OUTER`. */
  covered?: StackCardCovered;
}

interface BodyProps {
  children: ReactNode;
  className?: string;
  exitScrollRef: RefObject<HTMLDivElement | null>;
  isLast: boolean;
  covered: StackCardCovered;
}

function StackCardBody({ children, className, exitScrollRef, isLast, covered }: BodyProps) {
  const { opacity, scale, rotate } = useStackCardExit(exitScrollRef, isLast, covered);

  return (
    <motion.div
      className={cn('h-full w-full backface-hidden', className)}
      style={{ opacity, scale, rotate, transformOrigin: '50% 0%' }}
    >
      {children}
    </motion.div>
  );
}

/**
 * One sticky card of a stack: shrinks, tilts and fades while the next card covers it (catalog name: `stack-cards`).
 * Under reduced motion it stays sticky but never scales, rotates or fades.
 */
export function StackCard({
  children,
  index = 0,
  isLast = false,
  stickyTop = 50,
  heightClassName = 'h-[540px] sm:h-[620px] lg:h-[730px]',
  spacingClassName = 'mb-[60px] md:mb-[100px]',
  className,
  bodyClassName,
  scrollRef,
  exitScrollRef,
  covered = COVERED_OUTER,
}: StackCardProps) {
  const reducedMotion = useReducedMotion();
  const ownSentinelRef = useRef<HTMLDivElement>(null);
  const sentinelRef = scrollRef ?? ownSentinelRef;

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none h-0 w-full shrink-0"
        ref={sentinelRef}
      />
      <article
        className={cn(
          'sticky w-full backface-hidden',
          heightClassName,
          spacingClassName,
          className,
        )}
        style={{ top: stickyTop, zIndex: 10 + index }}
      >
        {reducedMotion ? (
          <div className={cn('h-full w-full', bodyClassName)}>{children}</div>
        ) : (
          <StackCardBody
            className={bodyClassName}
            covered={covered}
            exitScrollRef={exitScrollRef ?? sentinelRef}
            isLast={isLast}
          >
            {children}
          </StackCardBody>
        )}
      </article>
    </>
  );
}
