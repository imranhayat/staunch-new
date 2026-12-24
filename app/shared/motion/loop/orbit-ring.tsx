import { type ReactNode, useEffect, useLayoutEffect, useRef, useState } from 'react';

import { cn } from '@/shared/lib/utils';
import { useReducedMotion } from '@/shared/ui/motion';

import { ease, type OrbitBox, orbitPose, type OrbitSpot } from './orbit-ring-math';
import { useLoopActive } from './use-loop-active';

export type OrbitItem = {
  id: string;
  /** Contents of the item's box. They read `--tilt` (degrees) to turn their face with the ring. */
  node: ReactNode;
  /** Position around the ring, 0 to count - 1. Defaults to the item's place in the list. */
  slot?: number;
  /** Where the item rests once the ring settles. Items without one drift out and fade. */
  spot?: OrbitSpot;
};

export type OrbitRingProps = {
  box?: OrbitBox;
  children?: ReactNode;
  className?: string;
  /** Item id shown above every other one (an opened chapter). */
  raisedId?: string | null;
  items: readonly OrbitItem[];
  itemSize: OrbitBox;
  /** Called on every painted frame with the eased settle amount (0..1) and the clock in seconds, for DOM-driven effects. */
  onFrame?: (frame: { ease: number; time: number }) => void;
  /** Reports once the ring has fully settled, and again when it leaves the settled state. */
  onSettledChange?: (done: boolean) => void;
  /** True to fly the items with a spot to their places; false to orbit. */
  settled: boolean;
};

const DEFAULT_BOX: OrbitBox = { height: 900, width: 1440 };
const SETTLE_SECONDS = 1.4;
const UNSETTLE_SECONDS = 1.1;
const MAX_FRAME_SECONDS = 0.05;
const ITEM_PERSPECTIVE = 900;

/**
 * Items orbiting an ellipse (catalog name: orbit-ring). The layout is a fixed design box scaled to the container's width
 * (a `--s` variable on the stage lets items counter-scale their text; `children` sit inside the same box, so they scale with it). One animation frame loop writes each item's
 * transform straight to the DOM, so the 36 items never re-render. It pauses off screen and in a hidden tab. Under
 * reduced motion the ring starts settled and stays still.
 */
export function OrbitRing({
  box = DEFAULT_BOX,
  children,
  className,
  items,
  itemSize,
  onFrame,
  onSettledChange,
  raisedId = null,
  settled,
}: OrbitRingProps) {
  const reduced = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const targetRef = useRef(settled);
  const raisedRef = useRef(raisedId);
  const settledCallback = useRef(onSettledChange);
  const frameCallback = useRef(onFrame);
  const active = useLoopActive(stageRef);
  const [scale, setScale] = useState(1);
  const progress = useRef(reduced ? 1 : 0);
  const clock = useRef(0);
  const wasDone = useRef(false);

  useEffect(() => {
    targetRef.current = settled;
    raisedRef.current = raisedId;
    settledCallback.current = onSettledChange;
    frameCallback.current = onFrame;
  });

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const measure = () => setScale(Math.min(1, stage.clientWidth / box.width));
    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(stage);

    return () => observer.disconnect();
  }, [box.width]);

  useEffect(() => {
    let frame = 0;
    let last = 0;
    const spots = items.map((item) => item.spot);
    let heroIndex = 0;
    const phases = spots.map((spot) => (spot ? heroIndex++ : 0));

    function paint() {
      const settledAmount = progress.current;

      items.forEach((item, slot) => {
        const el = itemRefs.current[slot];
        if (!el) return;

        const raised = raisedRef.current === item.id;
        const pose = orbitPose(
          item.slot ?? slot,
          items.length,
          clock.current,
          settledAmount,
          box,
          itemSize,
          spots[slot],
          phases[slot],
        );

        el.style.transform = `translate3d(${pose.x.toFixed(1)}px, ${pose.y.toFixed(1)}px, 0) scale(${pose.scale.toFixed(3)})`;
        el.style.opacity = pose.opacity.toFixed(2);
        el.style.visibility = pose.opacity <= 0 ? 'hidden' : 'visible';
        el.style.zIndex = String(raised ? 2000 : pose.zIndex);
        el.style.setProperty('--tilt', `${pose.tilt.toFixed(1)}deg`);
      });

      frameCallback.current?.({ ease: ease(settledAmount), time: clock.current });

      const done = settledAmount > 0.98;
      if (done !== wasDone.current) {
        wasDone.current = done;
        settledCallback.current?.(done);
      }
    }

    if (reduced) {
      progress.current = 1;
      paint();

      return;
    }

    function step(now: number) {
      const dt = Math.min(MAX_FRAME_SECONDS, Math.max(0, (now - last) / 1000));
      last = now;
      clock.current += dt;
      progress.current = targetRef.current
        ? Math.min(1, progress.current + dt / SETTLE_SECONDS)
        : Math.max(0, progress.current - dt / UNSETTLE_SECONDS);
      paint();
      frame = requestAnimationFrame(step);
    }

    paint();

    if (active) {
      last = performance.now();
      frame = requestAnimationFrame(step);
    }

    return () => cancelAnimationFrame(frame);
  }, [active, box, itemSize, items, reduced]);

  return (
    <div
      className={cn('relative w-full overflow-hidden', className)}
      ref={stageRef}
      style={{ '--s': scale, height: box.height * scale } as React.CSSProperties}
    >
      <div
        className="absolute top-0 left-1/2 origin-top"
        style={{
          height: box.height,
          transform: `translateX(-50%) scale(${scale})`,
          width: box.width,
        }}
      >
        {items.map((item, slot) => (
          <div
            className="absolute top-0 left-0 will-change-transform"
            key={item.id}
            ref={(el) => {
              itemRefs.current[slot] = el;
            }}
            style={{
              height: itemSize.height,
              perspective: ITEM_PERSPECTIVE,
              width: itemSize.width,
            }}
          >
            {item.node}
          </div>
        ))}
        {children}
      </div>
    </div>
  );
}
