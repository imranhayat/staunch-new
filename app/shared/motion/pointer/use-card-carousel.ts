import { animate, type AnimationPlaybackControls, useMotionValue } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';

import { useReducedMotion } from '@/shared/ui/motion';

/** A press only becomes a drag after this many px, so links and buttons inside a card still get clicks. */
const DRAG_THRESHOLD_PX = 6;
/** How far past the ends a drag may stretch, as a share of the finger movement. */
const RUBBER_BAND = 0.35;
/** A flick carries on for this long before the carousel settles on a card. */
const FLICK_MS = 180;
const GLIDE = { duration: 0.7, ease: [0.22, 1, 0.36, 1], type: 'tween' } as const;

export interface UseCardCarouselOptions {
  /** Number of cards in the track. */
  count: number;
  onIndexChange?: (index: number) => void;
}

/**
 * Paged horizontal card carousel (catalog name: use-card-carousel). The track slides by one card per step with an eased
 * glide, can be dragged or swiped with any pointer (a flick settles on the nearest card, clicks that end a drag are
 * swallowed), and the viewport answers ArrowLeft, ArrowRight, Home and End. The track never scrolls past its last
 * card's right edge, so near the end several steps share the final position while the active index still advances.
 * Reduced motion jumps instead of gliding. Give the viewport `overflow-hidden touch-pan-y` and `tabIndex={0}`, and the
 * track `w-max` with a `style={{ x }}`.
 */
export function useCardCarousel({ count, onIndexChange }: UseCardCarouselOptions) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const x = useMotionValue(0);
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const indexRef = useRef(0);
  const metrics = useRef({ max: 0, pitch: 1 });
  const glide = useRef<AnimationPlaybackControls | null>(null);
  const reducedRef = useRef(reduced);
  const changeRef = useRef(onIndexChange);

  useEffect(() => {
    reducedRef.current = reduced;
    changeRef.current = onIndexChange;
  });

  const offsetFor = useCallback(
    (target: number) => -Math.min(target * metrics.current.pitch, metrics.current.max),
    [],
  );

  const glideTo = useCallback(
    (target: number) => {
      glide.current?.stop();
      if (reducedRef.current) {
        x.set(offsetFor(target));
        return;
      }
      glide.current = animate(x, offsetFor(target), GLIDE);
    },
    [offsetFor, x],
  );

  const goTo = useCallback(
    (target: number) => {
      const next = Math.min(Math.max(target, 0), count - 1);

      if (next !== indexRef.current) {
        indexRef.current = next;
        setIndex(next);
        changeRef.current?.(next);
      }
      glideTo(next);
    },
    [count, glideTo],
  );

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;

    if (!viewport || !track) {
      return;
    }

    const drag = { active: false, from: 0, last: 0, lastTime: 0, offset: 0, pressed: false };
    let suppressClick = false;
    let velocity = 0;

    function measure() {
      const [first, second] = Array.from(track!.children) as HTMLElement[];

      metrics.current = {
        max: Math.max(0, track!.offsetWidth - viewport!.clientWidth),
        pitch: first && second ? second.offsetLeft - first.offsetLeft : first?.offsetWidth || 1,
      };
      glide.current?.stop();
      x.set(offsetFor(indexRef.current));
    }

    function stretch(raw: number) {
      const { max } = metrics.current;

      if (raw > 0) {
        return raw * RUBBER_BAND;
      }

      return raw < -max ? -max + (raw + max) * RUBBER_BAND : raw;
    }

    const onDown = (event: PointerEvent) => {
      if (event.pointerType === 'mouse' && event.button !== 0) {
        return;
      }
      drag.pressed = true;
      drag.active = false;
      suppressClick = false;
      drag.from = event.clientX;
      drag.last = event.clientX;
      drag.lastTime = event.timeStamp;
      velocity = 0;
    };
    const onMove = (event: PointerEvent) => {
      if (!drag.pressed) {
        return;
      }
      if (!drag.active && Math.abs(event.clientX - drag.from) > DRAG_THRESHOLD_PX) {
        drag.active = true;
        drag.offset = x.get();
        drag.from = event.clientX;
        glide.current?.stop();
        viewport.setPointerCapture(event.pointerId);
        viewport.dataset.dragging = 'true';
      }
      if (drag.active) {
        const dt = event.timeStamp - drag.lastTime;

        if (dt > 0) {
          velocity = (event.clientX - drag.last) / dt;
        }
        drag.last = event.clientX;
        drag.lastTime = event.timeStamp;
        x.set(stretch(drag.offset + event.clientX - drag.from));
      }
    };
    const onUp = (event: PointerEvent) => {
      const wasDragging = drag.active;

      drag.pressed = false;
      drag.active = false;
      suppressClick = wasDragging;
      delete viewport.dataset.dragging;
      if (viewport.hasPointerCapture(event.pointerId)) {
        viewport.releasePointerCapture(event.pointerId);
      }
      if (!wasDragging) {
        return;
      }

      const { max, pitch } = metrics.current;
      const position = Math.min(Math.max(-(x.get() + velocity * FLICK_MS), 0), max);
      goTo(position >= max - 1 ? count - 1 : Math.round(position / pitch));
    };
    const onClick = (event: MouseEvent) => {
      if (suppressClick) {
        event.preventDefault();
        event.stopPropagation();
        suppressClick = false;
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : null;
      const jump = event.key === 'Home' ? 0 : event.key === 'End' ? count - 1 : null;

      if (step === null && jump === null) {
        return;
      }
      event.preventDefault();
      goTo(jump ?? indexRef.current + (step ?? 0));
    };

    const resize = new ResizeObserver(measure);
    measure();
    resize.observe(viewport);
    resize.observe(track);
    viewport.addEventListener('click', onClick, true);
    viewport.addEventListener('keydown', onKeyDown);
    viewport.addEventListener('pointerdown', onDown);
    viewport.addEventListener('pointermove', onMove);
    viewport.addEventListener('pointerup', onUp);
    viewport.addEventListener('pointercancel', onUp);

    return () => {
      glide.current?.stop();
      resize.disconnect();
      viewport.removeEventListener('click', onClick, true);
      viewport.removeEventListener('keydown', onKeyDown);
      viewport.removeEventListener('pointerdown', onDown);
      viewport.removeEventListener('pointermove', onMove);
      viewport.removeEventListener('pointerup', onUp);
      viewport.removeEventListener('pointercancel', onUp);
    };
  }, [count, goTo, offsetFor, x]);

  return {
    canNext: index < count - 1,
    canPrev: index > 0,
    goTo,
    index,
    next: useCallback(() => goTo(indexRef.current + 1), [goTo]),
    prev: useCallback(() => goTo(indexRef.current - 1), [goTo]),
    trackRef,
    viewportRef,
    x,
  };
}
