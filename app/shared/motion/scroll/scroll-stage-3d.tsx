import type { ReactNode, RefObject } from 'react';
import { useSyncExternalStore } from 'react';

import { useReducedMotion } from '@/shared/ui/motion';

import { ScrollStage3DAnimated } from './scroll-stage-3d-animated';
import { StageFrame } from './scroll-stage-3d-parts';

export interface ScrollStage3DProps {
  /** The tall section whose scroll progress drives the stage. */
  scrollTargetRef: RefObject<HTMLElement | null>;
  /** The stage content (a logo, an image, a canvas). */
  children: ReactNode;
  /** Colour of the two glow blobs. Any CSS colour. */
  glowColor?: string;
  /** Classes for the sticky wrapper. */
  className?: string;
  /** Classes for the stage box (size). */
  stageClassName?: string;
  /** Viewport width in px from which the stage animates. Below it, or under reduced motion, it is static. */
  enabledBreakpoint?: number;
}

const DEFAULT_WRAPPER =
  'order-2 py-4 md:sticky md:top-0 md:h-[min(100vh,--spacing(250))] md:items-start md:justify-center md:pt-[min(26vh,--spacing(65))] md:pb-0';
const DEFAULT_STAGE =
  'h-[min(42vh,--spacing(70))] w-[min(68vw,--spacing(63))] translate-y-4 md:h-[min(54vh,--spacing(130))] md:w-[min(46vw,--spacing(85))] md:translate-y-0';

function useMinWidth(px: number) {
  return useSyncExternalStore(
    (onChange) => {
      const list = window.matchMedia(`(min-width: ${px}px)`);
      list.addEventListener('change', onChange);

      return () => list.removeEventListener('change', onChange);
    },
    () => window.matchMedia(`(min-width: ${px}px)`).matches,
    () => false,
  );
}

/**
 * Sticky stage whose content scales and turns in 3D as a tall section scrolls, with two blurred glows
 * drifting behind it (catalog name: `scroll-stage-3d`). Static below the breakpoint and under reduced motion.
 */
export function ScrollStage3D({
  scrollTargetRef,
  children,
  glowColor = 'var(--color-primary)',
  className = DEFAULT_WRAPPER,
  stageClassName = DEFAULT_STAGE,
  enabledBreakpoint = 768,
}: ScrollStage3DProps) {
  const reducedMotion = useReducedMotion();
  const wideEnough = useMinWidth(enabledBreakpoint);

  if (reducedMotion || !wideEnough) {
    return (
      <StageFrame className={className} glowColor={glowColor} stageClassName={stageClassName}>
        {children}
      </StageFrame>
    );
  }

  return (
    <ScrollStage3DAnimated
      className={className}
      glowColor={glowColor}
      scrollTargetRef={scrollTargetRef}
      stageClassName={stageClassName}
    >
      {children}
    </ScrollStage3DAnimated>
  );
}
