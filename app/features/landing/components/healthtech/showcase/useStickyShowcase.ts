import { useCallback, useEffect, useRef, useState } from 'react';

/** Viewport heights outside this range keep the showcase unpinned (it would not fit, or has room to spare). */
const MIN_VIEWPORT = 520;
const MAX_VIEWPORT = 1400;
/** Space kept free for the fixed header above the pinned card. */
const HEADER_ROOM = 88;
const MIN_TOP = 80;
const TOP_LIFT = 72;
const STEP_RATIO = 0.6;
/** Phones (below `md`) never pin: the tabs change on tap or arrow only. */
const PHONE_MAX = 768;

export interface ShowcasePin {
  /** Layout height of the pinned card. */
  height: number;
  len: number;
  step: number;
  top: number;
  /** Scale that makes the pinned element fit the viewport. */
  zoom: number;
}

function samePin(a: ShowcasePin | null, b: ShowcasePin | null) {
  if (a === null || b === null) return a === b;
  return (
    a.height === b.height &&
    a.len === b.len &&
    a.step === b.step &&
    a.top === b.top &&
    a.zoom === b.zoom
  );
}

function measurePin(card: HTMLElement, count: number) {
  const vh = window.innerHeight;
  if (vh > MAX_VIEWPORT || vh < MIN_VIEWPORT || window.innerWidth < PHONE_MAX) return null;
  const offset = card.offsetTop;
  const height = card.offsetHeight;
  const zoom = Math.min(1, (vh - HEADER_ROOM) / height);
  const step = Math.round(vh * STEP_RATIO);
  return {
    height,
    len: Math.round(offset + height * zoom + step * count),
    step,
    top: Math.round(Math.max(MIN_TOP, (vh - height * zoom + TOP_LIFT) / 2) - offset),
    zoom,
  } satisfies ShowcasePin;
}

function scrollParent(node: HTMLElement | null): HTMLElement | null {
  for (let el = node?.parentElement; el; el = el.parentElement) {
    if (/(auto|scroll)/.test(getComputedStyle(el).overflowY) && el.scrollHeight > el.clientHeight) {
      return el;
    }
  }
  return null;
}

/**
 * Pins the showcase card while the page scrolls and steps through its tabs.
 * `pin` is null on phones and when the viewport is too short or too tall; the tabs then behave as plain tabs.
 */
export function useStickyShowcase(count: number) {
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<ShowcasePin | null>(null);
  const [pin, setPin] = useState<ShowcasePin | null>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const track = trackRef.current;
      const card = cardRef.current;
      if (!track || !card) return;
      const next = measurePin(card, count);
      if (!samePin(pinRef.current, next)) {
        pinRef.current = next;
        setPin(next);
        schedule();
      }
      if (next) {
        const progress = next.top - track.getBoundingClientRect().top;
        setIndex(Math.min(count - 1, Math.max(0, Math.floor(progress / next.step))));
      }
    };
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    schedule();
    window.addEventListener('scroll', schedule, { capture: true, passive: true });
    window.addEventListener('resize', schedule);
    const observer = new ResizeObserver(schedule);
    if (cardRef.current) observer.observe(cardRef.current);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule, true);
      window.removeEventListener('resize', schedule);
      observer.disconnect();
    };
  }, [count]);

  const select = useCallback((next: number) => {
    const current = pinRef.current;
    const track = trackRef.current;
    setIndex(next);
    if (!current || !track) return;
    const delta = track.getBoundingClientRect().top - current.top + (next + 0.5) * current.step;
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'auto'
      : 'smooth';
    const scroller = scrollParent(track);
    if (scroller) scroller.scrollBy({ behavior, top: delta });
    else window.scrollBy({ behavior, top: delta });
  }, []);

  return { cardRef, index, pin, select, trackRef };
}
