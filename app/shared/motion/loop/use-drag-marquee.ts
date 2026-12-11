import { useCallback, useEffect, useRef } from 'react';

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';
const MAX_FRAME_MS = 64;
/** A press only becomes a drag after this many px, so buttons inside the track still get clicks. */
const DRAG_THRESHOLD_PX = 6;
const NUDGE_MS = 650;

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

interface DragMarqueeOptions {
  /** Drift speed in px per second. */
  speed?: number;
  /** Offset in px at scale 1, so the track starts where the design crops it. A function is read on mount and must keep the same identity between renders. */
  startOffset?: number | (() => number);
}

/**
 * Seamless horizontal marquee (catalog name: drag-marquee). The track holds the same set of slides twice and its offset wraps by one
 * set width. It drifts on its own, pauses while the pointer hovers, focus is inside, or a drag is in
 * progress, stops under reduced motion, and can always be dragged or swiped.
 * The viewport may define `--s` (a unitless scale) so the start offset follows the responsive scale.
 */
export type { DragMarqueeOptions };
export function useDragMarquee({ speed = 40, startOffset = 0 }: DragMarqueeOptions = {}) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const nudgeRef = useRef<(px: number) => void>(() => {});

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const firstSet = track?.firstElementChild;

    if (!viewport || !track || !(firstSet instanceof HTMLElement)) {
      return;
    }

    const motion = window.matchMedia(REDUCED_MOTION);
    const scale = Number.parseFloat(getComputedStyle(viewport).getPropertyValue('--s')) || 1;
    const state = {
      drag: false,
      dragFrom: 0,
      dragOffset: 0,
      focus: false,
      hover: false,
      offset: (typeof startOffset === 'function' ? startOffset() : startOffset) * scale,
      offscreen: false,
      pressed: false,
      setWidth: 0,
      suppressClick: false,
      tween: null as null | { from: number; start: number; to: number },
    };
    let frame = 0;
    let last = 0;

    function apply() {
      const { setWidth } = state;

      if (setWidth > 0) {
        state.offset = ((state.offset % setWidth) + setWidth) % setWidth;
      }
      track!.style.transform = `translate3d(${-state.offset}px, 0, 0)`;
    }

    function measure() {
      state.setWidth = (firstSet as HTMLElement).offsetWidth;
      apply();
    }

    function tick(now: number) {
      const delta = last ? Math.min(now - last, MAX_FRAME_MS) : 0;

      last = now;
      if (state.tween) {
        const t = Math.min(1, (now - state.tween.start) / NUDGE_MS);
        state.offset = state.tween.from + (state.tween.to - state.tween.from) * easeInOut(t);
        apply();
        if (t === 1) {
          state.tween = null;
        }
      } else if (!state.drag && !state.hover && !state.focus) {
        state.offset += (speed * delta) / 1000;
        apply();
      }
      frame = window.requestAnimationFrame(tick);
    }

    function sync() {
      const run = !motion.matches && !state.offscreen && !document.hidden;

      if (run && !frame) {
        last = 0;
        frame = window.requestAnimationFrame(tick);
      } else if (!run && frame) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
    }

    const onDown = (event: PointerEvent) => {
      if (event.pointerType === 'mouse' && event.button !== 0) {
        return;
      }
      state.pressed = true;
      state.suppressClick = false;
      state.dragFrom = event.clientX;
      state.dragOffset = state.offset;
    };
    const onMove = (event: PointerEvent) => {
      if (
        state.pressed &&
        !state.drag &&
        Math.abs(event.clientX - state.dragFrom) > DRAG_THRESHOLD_PX
      ) {
        state.drag = true;
        state.tween = null;
        viewport.setPointerCapture(event.pointerId);
      }
      if (state.drag) {
        state.offset = state.dragOffset - (event.clientX - state.dragFrom);
        apply();
      }
    };
    const onUp = (event: PointerEvent) => {
      state.suppressClick = state.drag;
      state.pressed = false;
      state.drag = false;
      if (viewport.hasPointerCapture(event.pointerId)) {
        viewport.releasePointerCapture(event.pointerId);
      }
    };
    const onEnter = (event: PointerEvent) => {
      state.hover = event.pointerType === 'mouse';
    };
    const onLeave = () => {
      state.hover = false;
    };
    const onFocusIn = () => {
      state.focus = true;
    };
    const onFocusOut = (event: FocusEvent) => {
      state.focus = viewport.contains(event.relatedTarget as Node | null);
    };
    const onClick = (event: MouseEvent) => {
      if (state.suppressClick) {
        event.preventDefault();
        event.stopPropagation();
        state.suppressClick = false;
      }
    };
    nudgeRef.current = (px: number) => {
      const from = state.offset;
      state.tween = { from, start: performance.now(), to: (state.tween?.to ?? from) + px };
      if (!frame) {
        // Not animating (reduced motion or off screen): jump straight there.
        state.offset = state.tween.to;
        state.tween = null;
        apply();
      }
    };
    const resize = new ResizeObserver(measure);
    const visible = new IntersectionObserver(([entry]) => {
      state.offscreen = !entry?.isIntersecting;
      sync();
    });

    measure();
    resize.observe(firstSet);
    visible.observe(viewport);
    viewport.addEventListener('click', onClick, true);
    viewport.addEventListener('pointerdown', onDown);
    viewport.addEventListener('pointermove', onMove);
    viewport.addEventListener('pointerup', onUp);
    viewport.addEventListener('pointercancel', onUp);
    viewport.addEventListener('pointerenter', onEnter);
    viewport.addEventListener('pointerleave', onLeave);
    viewport.addEventListener('focusin', onFocusIn);
    viewport.addEventListener('focusout', onFocusOut);
    motion.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    sync();

    return () => {
      window.cancelAnimationFrame(frame);
      resize.disconnect();
      visible.disconnect();
      viewport.removeEventListener('click', onClick, true);
      viewport.removeEventListener('pointerdown', onDown);
      viewport.removeEventListener('pointermove', onMove);
      viewport.removeEventListener('pointerup', onUp);
      viewport.removeEventListener('pointercancel', onUp);
      viewport.removeEventListener('pointerenter', onEnter);
      viewport.removeEventListener('pointerleave', onLeave);
      viewport.removeEventListener('focusin', onFocusIn);
      viewport.removeEventListener('focusout', onFocusOut);
      motion.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
    };
  }, [speed, startOffset]);

  /** Glide the track by `px` (positive moves content left), e.g. one card for a "next" arrow. */
  const nudge = useCallback((px: number) => nudgeRef.current(px), []);

  return { nudge, trackRef, viewportRef };
}
