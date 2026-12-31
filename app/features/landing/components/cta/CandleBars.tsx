import { useEffect, useRef } from 'react';

import { useReducedMotion } from '@/shared/ui/motion';

import { type Candle, LOOP_MS, paintBars, paintLight } from './candle-bars';

/** The most pixels per CSS px the canvas is drawn at. */
const MAX_DPR = 2;

/**
 * Thin white candle bars rising across the card, with a soft light that sweeps left to right and rests.
 * It fills its parent (which must be positioned) and sits behind the card's content. Under reduced motion it is one still frame;
 * off screen it stops drawing.
 */
export function CandleBars({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    const card = canvas?.parentElement;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !card || !ctx) return;

    const base = document.createElement('canvas');
    const baseCtx = base.getContext('2d');
    if (!baseCtx) return;

    let frame = 0;
    let visible = true;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let trend: readonly Candle[] = [];

    // The bars are canvas strokes, so they take the card's text colour (white) instead of a hex value.
    const ink = () => getComputedStyle(canvas).color;

    const draw = (now: number) => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(base, 0, 0);
      if (!reduced) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.strokeStyle = ink();
        paintLight(ctx, trend, width, now % LOOP_MS);
      }
      if (!reduced && visible) frame = requestAnimationFrame(draw);
    };

    const rebuild = () => {
      cancelAnimationFrame(frame);
      width = card.clientWidth;
      height = card.clientHeight;
      if (!width || !height) return;
      dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      for (const layer of [canvas, base]) {
        layer.width = width * dpr;
        layer.height = height * dpr;
      }
      baseCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      baseCtx.strokeStyle = ink();
      trend = paintBars(baseCtx, width, height);
      draw(reduced ? 0 : performance.now());
    };

    const resize = new ResizeObserver(rebuild);
    resize.observe(card);
    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible && width) draw(performance.now());
    });
    watch.observe(card);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      watch.disconnect();
    };
  }, [reduced]);

  return (
    <canvas
      aria-hidden
      className={className ?? 'pointer-events-none absolute inset-0 -z-10 size-full text-white'}
      ref={ref}
    />
  );
}
