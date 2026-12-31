import { type RefObject, useEffect, useState } from 'react';

import { useReducedMotion } from '@/shared/ui/motion';

/** Scroll it takes to open one more card, and the rest at the end before the page moves on. */
const STEP = 420;
const HOLD = 200;
/** The section only pins on viewports this tall; a shorter or taller one gets the plain list. */
const MIN_VIEWPORT = 480;
const MAX_VIEWPORT = 1400;
/** The section is a phone-style single column below this width: the heading stays on top. */
const NARROW = 900;
/** How much of the remaining distance the smoothed scroll covers each frame. */
const EASE = 0.09;
const FALLBACK_GAP = { narrow: 40, wide: 100 } as const;

interface Refs {
  /** The clipped box the card list scrolls inside. */
  frame: RefObject<HTMLDivElement | null>;
  head: RefObject<HTMLDivElement | null>;
  list: RefObject<HTMLOListElement | null>;
  /** The section, which is pinned to the top of the viewport. */
  section: RefObject<HTMLElement | null>;
  /** The tall box that gives the section its scroll distance. */
  track: RefObject<HTMLDivElement | null>;
}

const clamp = (value: number) => Math.min(1, Math.max(0, value));

/**
 * Pins "Our Approach" while the page scrolls. The cards open in proportion to the scroll (eased), the list lifts so the
 * newest one stays in view, and the heading travels down the section to end one section gap above its bottom, level with
 * the last card. Below 900px the heading stays on top. All of it is written straight to the elements, so a scroll does not
 * render React. Returns whether the section is pinned: under reduced motion, or on a viewport too short or too tall, it is
 * a plain list with every card open.
 */
export function usePinnedProcess(refs: Refs): boolean {
  const reduced = useReducedMotion();
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    if (reduced) return;

    let raf = 0;
    let eased: number | null = null;
    let active = false;

    const release = () => {
      const { head, list, section, track } = refs;
      if (track.current) track.current.style.height = '';
      if (section.current) section.current.style.height = '';
      if (list.current) {
        list.current.style.transform = '';
        for (const card of Array.from(list.current.children) as HTMLElement[]) {
          card.querySelector<HTMLElement>('.web-process-open')?.style.removeProperty('height');
        }
      }
      if (head.current) head.current.style.transform = '';
      eased = null;
      if (active) {
        active = false;
        setPinned(false);
      }
    };

    const frame = () => {
      raf = 0;
      const { frame: win, head, list, section, track } = refs;
      const vh = window.innerHeight;
      if (!track.current || !section.current || !win.current || !head.current || !list.current)
        return;
      if (vh < MIN_VIEWPORT || vh > MAX_VIEWPORT) {
        release();
        return;
      }
      if (!active) {
        // React draws the pinned layout first; the next frame measures it.
        active = true;
        setPinned(true);
        raf = requestAnimationFrame(frame);
        return;
      }

      const cards = Array.from(list.current.children) as HTMLElement[];
      const total = (cards.length - 1) * STEP + HOLD;
      const narrow = track.current.clientWidth < NARROW;
      track.current.style.height = `${vh + total}px`;
      section.current.style.height = `${vh}px`;

      const done = Math.min(total, Math.max(0, -track.current.getBoundingClientRect().top));
      let moving = false;
      const current = eased === null ? done : eased + (done - eased) * EASE;
      eased = Math.abs(done - current) < 0.5 ? done : current;
      if (eased !== done) moving = true;

      const gapY = parseFloat(getComputedStyle(list.current).rowGap) || 0;
      let full = 0;
      cards.forEach((card, index) => {
        const shut = card.querySelector<HTMLElement>('.web-process-open');
        const inner = shut?.firstElementChild as HTMLElement | null;
        if (!shut || !inner) return;
        const amount = index ? clamp((eased! - (index - 1) * STEP - STEP * 0.3) / (STEP * 0.7)) : 1;
        const height = inner.scrollHeight;
        shut.style.height = `${amount * height}px`;
        card.dataset.open = String(amount > 0.45);
        full += card.offsetHeight - shut.offsetHeight + height + (index ? gapY : 0);
      });

      const progress = clamp(eased / ((cards.length - 1) * STEP));
      const gap =
        parseFloat(getComputedStyle(section.current).scrollMarginBottom) ||
        (narrow ? FALLBACK_GAP.narrow : FALLBACK_GAP.wide);
      const pad = parseFloat(getComputedStyle(list.current).paddingTop) || 0;
      const lift = Math.max(0, pad + full - (win.current.clientHeight - gap));
      list.current.style.transform = `translate3d(0,${-lift * progress}px,0)`;
      head.current.style.transform = narrow
        ? ''
        : `translate3d(0,${Math.max(0, vh - gap - head.current.offsetHeight) * progress}px,0)`;

      if (moving) raf = requestAnimationFrame(frame);
    };

    const kick = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };

    kick();
    window.addEventListener('scroll', kick, { passive: true });
    window.addEventListener('resize', kick);

    return () => {
      window.removeEventListener('scroll', kick);
      window.removeEventListener('resize', kick);
      if (raf) cancelAnimationFrame(raf);
      release();
    };
  }, [reduced, refs]);

  return pinned;
}
