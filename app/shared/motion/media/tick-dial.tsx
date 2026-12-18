import {
  animate,
  motion,
  type MotionValue,
  type SpringOptions,
  useMotionValue,
  useTransform,
} from 'motion/react';
import { useEffect, useMemo } from 'react';

import { useReducedMotion } from '@/shared/ui/motion';

export type TickDialProps = {
  /** Index (can be fractional) of the highlighted tick. It glides there on a spring when it changes. */
  position: number;
  className?: string;
  /** Number of ticks along the arc. */
  count?: number;
  /** Angle of the first tick in degrees, measured clockwise from the right-hand horizontal. */
  startAngle?: number;
  /** Angle between two ticks in degrees. */
  stepAngle?: number;
  /** Distance from the dial's centre to the outer end of every tick. */
  radius?: number;
  /** Length of a plain tick. */
  length?: number;
  /** Length of the highlighted tick (it extends inwards). */
  activeLength?: number;
  width?: number;
  activeWidth?: number;
  /** Opacity of the outermost ticks and of the ticks in the middle of the arc. */
  fadeFrom?: number;
  fadeTo?: number;
  spring?: SpringOptions;
};

const SPRING: SpringOptions = { damping: 26, mass: 1, stiffness: 90 };
const rad = (deg: number) => (deg * Math.PI) / 180;
/** Server and browser round trig differently in the last digits, so coordinates are rounded for hydration. */
const round = (value: number) => Math.round(value * 1000) / 1000;

type TickProps = {
  x1: number;
  x2: number;
  y1: number;
  y2: number;
  index: number;
  opacity: number;
  width: number;
  position: MotionValue<number>;
};

function Tick({ index, opacity, position, width, x1, x2, y1, y2 }: TickProps) {
  // The plain tick fades out as the highlight arrives, so the two never double up.
  const visible = useTransform(position, (value) => opacity * Math.min(1, Math.abs(index - value)));

  return (
    <motion.line
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth={width}
      style={{ opacity: visible }}
      x1={x1}
      x2={x2}
      y1={y1}
      y2={y2}
    />
  );
}

/**
 * Decorative arc of thin ticks with one long, thick highlight that glides from tick to tick (catalog name: tick-dial).
 * One inline SVG whose origin (0, 0) is the top centre of its viewBox, which spans the arc's outer radius on both
 * sides. Plain ticks use `currentColor` and fade from the middle outwards; the highlight uses the `--tick-dial-active`
 * custom property (falls back to `currentColor`). Reduced motion jumps straight to the tick.
 */
export function TickDial({
  activeLength = 58,
  activeWidth = 3,
  className,
  count = 41,
  fadeFrom = 0.12,
  fadeTo = 0.59,
  length = 28,
  position,
  radius = 458,
  spring = SPRING,
  startAngle = 14.2,
  stepAngle = 3.79,
  width = 2,
}: TickDialProps) {
  const reduced = useReducedMotion();
  const current = useMotionValue(position);
  const middle = (count - 1) / 2;

  useEffect(() => {
    if (reduced) {
      current.set(position);
      return;
    }
    const controls = animate(current, position, { type: 'spring', ...spring });

    return () => controls.stop();
  }, [current, position, reduced, spring]);

  const ticks = useMemo(
    () =>
      Array.from({ length: count }, (_, index) => {
        const angle = rad(startAngle + stepAngle * index);
        const edge = Math.min(index, count - 1 - index) / Math.max(1, middle - 1);

        return {
          index,
          opacity: fadeFrom + (fadeTo - fadeFrom) * Math.min(1, edge),
          x1: round(Math.cos(angle) * (radius - length)),
          x2: round(Math.cos(angle) * radius),
          y1: round(Math.sin(angle) * (radius - length)),
          y2: round(Math.sin(angle) * radius),
        };
      }),
    [count, fadeFrom, fadeTo, length, middle, radius, startAngle, stepAngle],
  );

  const angle = useTransform(current, (value) => rad(startAngle + stepAngle * value));
  const hx1 = useTransform(angle, (a) => Math.cos(a) * (radius - activeLength));
  const hx2 = useTransform(angle, (a) => Math.cos(a) * radius);
  const hy1 = useTransform(angle, (a) => Math.sin(a) * (radius - activeLength));
  const hy2 = useTransform(angle, (a) => Math.sin(a) * radius);

  const pad = activeWidth;

  return (
    <svg
      aria-hidden
      className={className}
      focusable="false"
      viewBox={`${-radius - pad} ${-pad} ${2 * (radius + pad)} ${radius + 2 * pad}`}
    >
      {ticks.map((tick) => (
        <Tick key={tick.index} position={current} width={width} {...tick} />
      ))}
      <motion.line
        stroke="var(--tick-dial-active, currentColor)"
        strokeLinecap="round"
        strokeWidth={activeWidth}
        x1={hx1}
        x2={hx2}
        y1={hy1}
        y2={hy2}
      />
    </svg>
  );
}
