import { motion, useAnimationFrame, useMotionValue } from 'motion/react';
import { useEffect, useRef } from 'react';

import { cn } from '@/shared/lib/utils';

/** Class toggled on <html> while the dual cursor owns the pointer (hides the native cursor). */
export const DUAL_CURSOR_ROOT_CLASS = 'has-dual-cursor';

/** Inputs where the native text caret must stay usable. */
const TEXT_SELECTOR =
  'input:not([type="submit"]):not([type="button"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"]), textarea, [contenteditable="true"]';

/** Dot stays nearly glued; ring trails slightly. Per-frame factors at 60fps. */
const DOT_LERP = 0.55;
const RING_LERP = 0.28;
const SIZE_LERP = 0.22;
const FRAME_MS = 1000 / 60;

export interface DualCursorLayerProps {
  className?: string;
  interactiveSelector: string;
  magnetic: number;
  ringSize: number;
  ringSizeHover: number;
  dotSize: number;
  dotSizeHover: number;
}

interface Point {
  x: number;
  y: number;
}

interface CursorState {
  ready: boolean;
  dpr: number;
  mouse: Point;
  dot: Point;
  ring: Point;
  magnet: Point & { active: boolean };
  ringSize: number;
  dotSize: number;
  targetRingSize: number;
  targetDotSize: number;
}

/** Frame-rate independent version of a per-frame lerp factor. */
function ease(from: number, to: number, factor: number, deltaMs: number) {
  const k = 1 - Math.pow(1 - factor, Math.min(deltaMs, 64) / FRAME_MS);

  return from + (to - from) * k;
}

/** Snap to the device pixel grid so the 1px stroke never sits on a half pixel. */
function snap(value: number, dpr: number) {
  return Math.round(value * dpr) / dpr;
}

/** The live cursor: pointer listeners plus a motion frame loop that writes motion values (no React state per frame). */
export function DualCursorLayer({
  className,
  interactiveSelector,
  magnetic,
  ringSize,
  ringSizeHover,
  dotSize,
  dotSizeHover,
}: DualCursorLayerProps) {
  const opacity = useMotionValue(0);
  const ringX = useMotionValue(0);
  const ringY = useMotionValue(0);
  const ringBox = useMotionValue(ringSize);
  const dotX = useMotionValue(0);
  const dotY = useMotionValue(0);
  const dotBox = useMotionValue(dotSize);
  const state = useRef<CursorState>({
    ready: false,
    dpr: 1,
    mouse: { x: 0, y: 0 },
    dot: { x: 0, y: 0 },
    ring: { x: 0, y: 0 },
    magnet: { x: 0, y: 0, active: false },
    ringSize,
    dotSize,
    targetRingSize: ringSize,
    targetDotSize: dotSize,
  });

  useEffect(() => {
    const html = document.documentElement;
    const s = state.current;
    const center = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

    s.mouse = { ...center };
    s.dot = { ...center };
    s.ring = { ...center };
    s.ringSize = ringSize;
    s.dotSize = dotSize;
    s.dpr = window.devicePixelRatio || 1;
    s.ready = true;
    html.classList.add(DUAL_CURSOR_ROOT_CLASS);

    const clearMagnet = () => {
      s.magnet.active = false;
      s.targetRingSize = ringSize;
      s.targetDotSize = dotSize;
    };

    const onPointerMove = (event: PointerEvent) => {
      s.mouse.x = event.clientX;
      s.mouse.y = event.clientY;
      opacity.set(1);

      const target = event.target;

      if (!(target instanceof Element)) {
        clearMagnet();

        return;
      }

      if (target.closest(TEXT_SELECTOR)) {
        html.classList.remove(DUAL_CURSOR_ROOT_CLASS);
        opacity.set(0);
        clearMagnet();

        return;
      }

      html.classList.add(DUAL_CURSOR_ROOT_CLASS);

      const interactive = target.closest(interactiveSelector);

      if (interactive instanceof HTMLElement) {
        const rect = interactive.getBoundingClientRect();
        s.targetRingSize = ringSizeHover;
        s.targetDotSize = dotSizeHover;
        s.magnet = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2, active: true };
      } else {
        clearMagnet();
      }
    };

    const hide = () => opacity.set(0);
    const onVisibility = () => {
      if (document.visibilityState === 'hidden') {
        hide();
      }
    };
    const onResize = () => {
      s.dpr = window.devicePixelRatio || 1;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    html.addEventListener('mouseleave', hide);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      s.ready = false;
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      html.removeEventListener('mouseleave', hide);
      document.removeEventListener('visibilitychange', onVisibility);
      html.classList.remove(DUAL_CURSOR_ROOT_CLASS);
    };
  }, [interactiveSelector, ringSize, ringSizeHover, dotSize, dotSizeHover, opacity]);

  useAnimationFrame((_, delta) => {
    const s = state.current;

    if (!s.ready) {
      return;
    }

    // Magnetic pull: aim part of the way from the pointer toward the hovered element's centre.
    const targetX = s.magnet.active ? s.mouse.x + (s.magnet.x - s.mouse.x) * magnetic : s.mouse.x;
    const targetY = s.magnet.active ? s.mouse.y + (s.magnet.y - s.mouse.y) * magnetic : s.mouse.y;

    s.dot.x = ease(s.dot.x, targetX, DOT_LERP, delta);
    s.dot.y = ease(s.dot.y, targetY, DOT_LERP, delta);
    s.ring.x = ease(s.ring.x, targetX, RING_LERP, delta);
    s.ring.y = ease(s.ring.y, targetY, RING_LERP, delta);
    s.ringSize = ease(s.ringSize, s.targetRingSize, SIZE_LERP, delta);
    s.dotSize = ease(s.dotSize, s.targetDotSize, SIZE_LERP, delta);

    // Whole CSS pixels for the box size keep the stroke crisp; the position snaps to the device grid.
    const ringPx = Math.max(ringSize, Math.round(s.ringSize));
    const dotPx = Math.max(Math.min(dotSize, dotSizeHover), Math.round(s.dotSize));

    ringBox.set(ringPx);
    ringX.set(snap(s.ring.x - ringPx / 2, s.dpr));
    ringY.set(snap(s.ring.y - ringPx / 2, s.dpr));
    dotBox.set(dotPx);
    dotX.set(snap(s.dot.x - dotPx / 2, s.dpr));
    dotY.set(snap(s.dot.y - dotPx / 2, s.dpr));
  });

  return (
    <motion.div
      aria-hidden="true"
      className={cn(
        'pointer-events-none fixed inset-0 z-[10000] text-white mix-blend-difference transition-opacity duration-150',
        className,
      )}
      style={{ opacity }}
    >
      <motion.div
        className="absolute top-0 left-0 rounded-full border border-current will-change-transform"
        style={{ x: ringX, y: ringY, width: ringBox, height: ringBox }}
      />
      <motion.div
        className="absolute top-0 left-0 rounded-full bg-current will-change-transform"
        style={{ x: dotX, y: dotY, width: dotBox, height: dotBox }}
      />
    </motion.div>
  );
}
