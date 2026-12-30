export type PillPose = { opacity: number; rotate: number; scale: number; x: number; y: number };

/** Where the cards settle on wide screens: two columns, the right one half a row lower. Percent of the stage. */
export type PillLayout = {
  leftX: number;
  rightX: number;
  rowStep: number;
  stagger: number;
  yStart: number;
};

export const DEFAULT_PILL_LAYOUT: PillLayout = {
  leftX: 18,
  rightX: 82,
  rowStep: 12.5,
  stagger: 6.5,
  yStart: 37,
};

/** Angles the cards start at before they straighten; reused in turn. */
const START_ANGLES = [-14, 12, -10, 15, -12, 10, -16, 13, -9] as const;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const lerp = (from: number, to: number, t: number) => from + (to - from) * t;
const ease = (t: number) => 1 - (1 - t) ** 3;

export function startAngle(index: number) {
  return START_ANGLES[index % START_ANGLES.length] ?? 0;
}

function settledSpot(index: number, layout: PillLayout) {
  const right = index % 2 === 1;
  const row = Math.floor(index / 2);

  return {
    x: right ? layout.rightX : layout.leftX,
    y: layout.yStart + row * layout.rowStep + (right ? layout.stagger : 0),
  };
}

/**
 * Pose of one card for the scroll progress `p` (0 to 1) when two columns fit: each card rises from the bottom
 * centre, growing from 0.28 to 1 and straightening, one after the other (each takes 19% of the scroll).
 */
export function widePose(p: number, index: number, count: number, layout: PillLayout): PillPose {
  const duration = 0.19;
  const start = 0.03 + index * ((0.94 - duration) / Math.max(count - 1, 1));
  const q = clamp((p - start) / duration, 0, 1);
  const e = ease(q);
  const spot = settledSpot(index, layout);

  return {
    opacity: clamp(q * 3, 0, 1),
    rotate: lerp(startAngle(index), 0, e),
    scale: lerp(0.28, 1, e),
    x: lerp(50, spot.x, e),
    y: lerp(90, spot.y, e),
  };
}

/**
 * Pose of one card on phones: cards arrive one at a time near the bottom, settle slightly left or right of centre,
 * then drift up and fade as newer ones arrive. `slots` (0 for the default) is how many settled cards stay visible
 * above the device when the device sits lower: the cards rest higher, step closer together and fade after `slots` arrivals.
 */
export function narrowPose(p: number, index: number, count: number, slots = 0): PillPose {
  const age = p * (count + 0.8) - index;
  const side = index % 2 === 0 ? -1 : 1;
  const angle = startAngle(index);
  const rest = slots > 0 ? 57.5 : 62;
  const step = slots > 2 ? 11.5 : slots > 0 ? 13 : 10;

  if (age <= 0) {
    return { opacity: 0, rotate: angle, scale: 0.28, x: 50, y: 84 };
  }

  if (age < 1) {
    const e = ease(age);

    return {
      opacity: clamp(age * 3, 0, 1),
      rotate: lerp(angle, 0, e),
      scale: lerp(0.28, 1, e),
      x: lerp(50, 50 + side * 7, e),
      y: lerp(84, rest, e),
    };
  }

  return {
    opacity: slots > 0 ? clamp(1 - (age - slots) * 3, 0, 1) : clamp(1 - (age - 2.2), 0, 1),
    rotate: 0,
    scale: 1,
    x: 50 + side * 7,
    y: rest - (age - 1) * step,
  };
}
