/** Smoothstep of `p` between `from` and `to`, clamped to 0..1. */
export function span(p: number, from: number, to: number) {
  const t = Math.min(1, Math.max(0, (p - from) / (to - from)));

  return t * t * (3 - 2 * t);
}

/** Canvas units: card width plus the gap between slots. */
const SLOT_STEP = 330;
/** How far above its slot the stack starts, and the extra lift per card. */
const STACK_RISE = 430;
const STACK_RISE_STEP = 6;
/** Fan angle between neighbouring cards at the widest point of the spread. */
const FAN_STEP = 8;

/**
 * Deal progress for a stage whose top edge sits `top` px from the viewport top: 0 while the top is below 55% of the
 * viewport, 1 once it has travelled a further 65% of the viewport height up.
 */
export function dealProgress(top: number, viewportHeight: number) {
  return Math.min(1, Math.max(0, (viewportHeight * 0.55 - top) / (viewportHeight * 0.65)));
}

/** Where card `index` of `count` is at progress `p`: offsets from its slot in canvas px, and the fan angle in degrees. */
export function dealPose(p: number, index: number, count: number) {
  const spread = span(p, 0.12, 0.68);
  const left = 1 - spread;
  const mid = (count - 1) / 2;

  return {
    rotate: (index - mid) * FAN_STEP * Math.sin(Math.PI * spread),
    x: (mid - index) * SLOT_STEP * left,
    y: -(STACK_RISE + index * STACK_RISE_STEP) * left,
  };
}

/** 0 shows the back, 1 the front; card `index` turns over after the cards have spread. */
export function flipAt(p: number, index: number) {
  return span(p, 0.45 + index * 0.07, 0.7 + index * 0.07);
}

/** The heading block fades in once the cards have turned. */
export function headAt(p: number) {
  return span(p, 0.72, 0.98);
}
