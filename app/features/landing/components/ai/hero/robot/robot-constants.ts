/** Colours as three.js hex numbers; the scene has no CSS to read tokens from. */
export const ROBOT_COLORS = {
  accent: 0xb78eff,
  chestMark: 0x7237fc,
  eye: 0xffffff,
  joint: 0x2a2a3a,
  keyLight: 0xffffff,
  leftFill: 0xb78eff,
  panel: 0x14141f,
  rightFill: 0x6ab4ff,
  shell: 0xe8e5f1,
  /** The screen frame blends around these four times, back to the first. */
  ringStops: [0xb78eff, 0x7137ff, 0x4aa8ff, 0xff7a45, 0xb78eff],
} as const;

/** The camera looks at the robot from the front; the stage's aspect sets the width. */
export const CAMERA = {
  fov: 30,
  lookAtY: 0.2,
  near: 0.1,
  far: 50,
  position: [0, 0.2, 9.5],
} as const;

export const RENDER = { exposure: 1.05, maxPixelRatio: 2 } as const;

/** Where the robot sits when the stage is wider than the copy column (desktop layout). */
export const DESKTOP = {
  /** Aspect above which the robot moves less far right. */
  wideAspect: 1.3,
  /** Share of the visible width the robot shifts right. */
  shiftWide: 0.23,
  shiftNarrow: 0.27,
  minScale: 0.72,
  /** Aspect at which the robot is at full size. */
  fullScaleAspect: 1.5,
  /** Matches the layout breakpoint where the stage becomes an overlay. */
  query: '(min-width: 1024px)',
} as const;

export const POINTER = {
  /** Offset limits, in half-stage units. */
  limitX: 1.2,
  limitY: 1,
  /** Idle time before the robot looks back at the centre. */
  idleMs: 1200,
  /** Share of the way to the target covered per 60 Hz frame. */
  followRate: 0.08,
  restRate: 0.025,
} as const;

export const BREATH_RATE = 1.05;

export const BLINK = {
  firstDelay: 2,
  /** Seconds between blinks: a base plus up to `spread` more. */
  base: 3,
  spread: 4,
  /** Per 60 Hz frame. */
  step: 0.12,
  minScale: 0.1,
} as const;
