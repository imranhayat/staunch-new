export type OrbitSpot = { x: number; y: number };

export type OrbitBox = { height: number; width: number };

export type OrbitPose = {
  /** Fade out of an item that is leaving the ring (0 hides it). */
  opacity: number;
  /** Tilt of the item's face around the vertical axis, in degrees. */
  tilt: number;
  scale: number;
  x: number;
  y: number;
  zIndex: number;
};

const ORBIT_RX = 520;
const ORBIT_RY = 315;
const TURNS_PER_SECOND = 0.22;
const SETTLED_TILT = 16;

export const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);
const mix = (from: number, to: number, t: number) => from + (to - from) * t;

/**
 * Pose of item `slot` of `count` at time `t` seconds, `settled` (0..1) of the way to its resting place. An item with a
 * `spot` flies there and floats; one without drifts outward and fades. All sizes are in the design box's units.
 */
export function orbitPose(
  slot: number,
  count: number,
  t: number,
  settled: number,
  box: OrbitBox,
  item: OrbitBox,
  spot?: OrbitSpot,
  floatPhase = 0,
): OrbitPose {
  const e = ease(settled);
  const a = (slot / count) * Math.PI * 2 - Math.PI * 0.75 + t * TURNS_PER_SECOND * 1;
  const x0 = box.width / 2 + ORBIT_RX * Math.cos(a) - item.width / 2;
  const y0 = box.height / 2 + ORBIT_RY * Math.sin(a) - item.height / 2;
  const depth = (Math.sin(a) + 1) / 2;
  const ringScale = 0.58 + 0.14 * depth;
  const ringTilt = 34 + 16 * Math.cos(a);
  const zIndex = Math.round(y0 + item.height / 2);

  if (!spot) {
    return {
      opacity: Math.max(0, 1 - e * 1.7),
      scale: ringScale,
      tilt: ringTilt,
      x: x0 + 240 * Math.cos(a) * e,
      y: y0 + 150 * Math.sin(a) * e,
      zIndex,
    };
  }

  const float = settled > 0.98 ? Math.sin(t * 0.9 + floatPhase * 1.3) * 7 : 0;

  return {
    opacity: 1,
    scale: mix(ringScale, 1, e),
    tilt: mix(ringTilt, SETTLED_TILT, e),
    x: mix(x0, spot.x, e),
    y: mix(y0, spot.y + float, e),
    zIndex,
  };
}
