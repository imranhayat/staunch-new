import { type RefObject, useEffect, useState } from 'react';

import { useReducedMotion } from '@/shared/ui/motion';

/** Scroll it takes to open one more card, and the rest at the end before the page moves on. */
const STEP = 260;
const HOLD = 260;
/** The section only pins on viewports this tall; a shorter or taller one gets the plain list. */
const MIN_VIEWPORT = 480;
const MAX_VIEWPORT = 1400;
/** Room kept under the newest card. */
const BOTTOM_ROOM = 24;

export interface PinnedStages {
  /** Height of the pinned section: the viewport. */
  frame: number;
  /** How far the list is lifted so the newest card stays in view. */
  lift: number;
  /** Index of the newest open card; the cards before it are open too. */
  open: number;
  pinned: boolean;
  /** Height of the tall wrapper that gives the section its scroll distance. */
  track: number;
}

const PLAIN: PinnedStages = { frame: 0, lift: 0, open: 0, pinned: false, track: 0 };

interface Refs {
  /** The clipped box the list scrolls inside. */
  frame: RefObject<HTMLDivElement | null>;
  list: RefObject<HTMLOListElement | null>;
  wrap: RefObject<HTMLDivElement | null>;
}

const same = (a: PinnedStages, b: PinnedStages) =>
  a.frame === b.frame &&
  a.lift === b.lift &&
  a.open === b.open &&
  a.pinned === b.pinned &&
  a.track === b.track;

/**
 * Pins "Our Approach" while the page scrolls and opens one card per `STEP` of scroll, lifting the list so the newest
 * card stays in view. Under reduced motion, or on a viewport too short or tall, it stays a plain list with every card open.
 */
export function usePinnedStages(refs: Refs, count: number): PinnedStages {
  const reduced = useReducedMotion();
  const [state, setState] = useState<PinnedStages>(PLAIN);

  useEffect(() => {
    if (reduced) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const wrap = refs.wrap.current;
      const win = refs.frame.current;
      const list = refs.list.current;
      const vh = window.innerHeight;
      if (
        !wrap ||
        !win ||
        !list ||
        !list.children.length ||
        vh < MIN_VIEWPORT ||
        vh > MAX_VIEWPORT
      ) {
        setState((current) => (current.pinned ? PLAIN : current));
        return;
      }

      const done = -wrap.getBoundingClientRect().top;
      const open = Math.max(0, Math.min(count - 1, Math.floor(done / STEP + 0.35)));
      const first = list.children[0] as HTMLElement;
      const card = list.children[open] as HTMLElement;
      const shut = card.querySelector<HTMLElement>('.web-process-open');
      const full = shut?.firstElementChild as HTMLElement | null;
      const pad = parseFloat(getComputedStyle(list).paddingTop);
      const top = card.offsetTop - first.offsetTop;
      // Measured with the card's final height, so the lift does not jump while it opens.
      const bottom =
        top + card.offsetHeight - (shut?.offsetHeight ?? 0) + (full?.scrollHeight ?? 0);
      const lift = Math.max(0, Math.min(top + pad, pad + bottom + BOTTOM_ROOM - win.clientHeight));

      const next: PinnedStages = {
        frame: vh,
        lift: Math.round(lift),
        open,
        pinned: true,
        track: vh + (count - 1) * STEP + HOLD,
      };
      setState((current) => (same(current, next) ? current : next));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);

    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [count, reduced, refs.frame, refs.list, refs.wrap]);

  return state;
}
