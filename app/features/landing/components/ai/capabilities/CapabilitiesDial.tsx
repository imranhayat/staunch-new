import { TickDial } from '@/shared/motion/media';
import { Appear } from '@/shared/motion/reveal';

import { DIAL_START_TICK, DIAL_TICKS_PER_CARD } from '../../../ai-capabilities-content';

interface CapabilitiesDialProps {
  active: number;
}

/** Ticks arc behind the header; the violet one steps along as the active card changes. */
export function CapabilitiesDial({ active }: CapabilitiesDialProps) {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute mt-[calc(var(--section-gap)-var(--spacing)*16)] top-[calc(var(--dial-w)*-0.0541)] left-1/2 -z-10 w-(--dial-w) -translate-x-1/2 text-neutral-1700 dark:text-white [--dial-w:--spacing(166)] md:[--dial-w:clamp(--spacing(175),64.2vw,--spacing(231))] [--tick-dial-active:var(--color-primary)] md:mt-[calc(var(--section-gap)-var(--spacing)*17)] md:left-[52.5%]"
    >
      <Appear amount={0.05} preset="fade" trigger="in-view">
        <TickDial
          className="block h-auto w-full"
          position={DIAL_START_TICK - active * DIAL_TICKS_PER_CARD}
        />
      </Appear>
    </div>
  );
}
