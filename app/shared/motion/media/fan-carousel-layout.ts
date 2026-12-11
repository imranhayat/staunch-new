export type FanCardPose = { x: number; y: number; rotate: number; scale: number };

/** Card box for one breakpoint, in px. */
export type FanCardSize = {
  cardWidth: number;
  cardHeight: number;
  borderRadius: number;
  containerHeight: number;
};

export const DESKTOP_CARD: FanCardSize = {
  cardWidth: 240,
  cardHeight: 360,
  borderRadius: 24,
  containerHeight: 480,
};

export const MOBILE_CARD: FanCardSize = {
  cardWidth: 156,
  cardHeight: 234,
  borderRadius: 20,
  containerHeight: 300,
};

/**
 * Exact desktop transforms captured from the source (5-card fan), rest state and all 5 possible
 * hover states. They are not a clean formula (the original layout engine produced them), so they
 * are reproduced verbatim rather than approximated.
 */
export const REST_LAYOUT: FanCardPose[] = [
  { x: -240, y: 48, rotate: -24, scale: 0.88 },
  { x: -120, y: 12, rotate: -12, scale: 0.94 },
  { x: 0, y: 0, rotate: 0, scale: 1 },
  { x: 120, y: 12, rotate: 12, scale: 0.94 },
  { x: 240, y: 48, rotate: 24, scale: 0.88 },
];

export const HOVER_LAYOUT: Record<number, FanCardPose[]> = {
  0: [
    { x: -240, y: -12, rotate: -24, scale: 1.012 },
    { x: -11.25, y: 12, rotate: -7.83333, scale: 0.9024 },
    { x: 66.9231, y: 0, rotate: 2.27273, scale: 0.96 },
    { x: 168.333, y: 12, rotate: 13.5625, scale: 0.9024 },
    { x: 277.826, y: 48, rotate: 25.1905, scale: 0.8448 },
  ],
  1: [
    { x: -348.75, y: 48, rotate: -28.1667, scale: 0.8448 },
    { x: -120, y: -48, rotate: -12, scale: 1.081 },
    { x: 108.75, y: 0, rotate: 4.16667, scale: 0.96 },
    { x: 186.923, y: 12, rotate: 14.2727, scale: 0.9024 },
    { x: 288.333, y: 48, rotate: 25.5625, scale: 0.8448 },
  ],
  2: [
    { x: -306.923, y: 48, rotate: -26.2727, scale: 0.8448 },
    { x: -228.75, y: 12, rotate: -16.1667, scale: 0.9024 },
    { x: 0, y: -60, rotate: 0, scale: 1.15 },
    { x: 228.75, y: 12, rotate: 16.1667, scale: 0.9024 },
    { x: 306.923, y: 48, rotate: 26.2727, scale: 0.8448 },
  ],
  3: [
    { x: -288.333, y: 48, rotate: -25.5625, scale: 0.8448 },
    { x: -186.923, y: 12, rotate: -14.2727, scale: 0.9024 },
    { x: -108.75, y: 0, rotate: -4.16667, scale: 0.96 },
    { x: 120, y: -48, rotate: 12, scale: 1.081 },
    { x: 348.75, y: 48, rotate: 28.1667, scale: 0.8448 },
  ],
  4: [
    { x: -277.826, y: 48, rotate: -25.1905, scale: 0.8448 },
    { x: -168.333, y: 12, rotate: -13.5625, scale: 0.9024 },
    { x: -66.9231, y: 0, rotate: -2.27273, scale: 0.96 },
    { x: 11.25, y: 12, rotate: 7.83333, scale: 0.9024 },
    { x: 240, y: -12, rotate: 24, scale: 1.012 },
  ],
};

const MOBILE_FAN = {
  spacing: 28,
  rotationIntensity: 8,
  scaleDecay: 0.04,
  hoverBoost: 1.04,
  hoverLift: 20,
  cornerSlide: 24,
  cornerNeighborShift: 12,
  hoverSpread: 20,
  hoverTighten: 8,
};

/** Mobile-only formula fan (no exact reference data was captured for this breakpoint). */
export function getMobileZIndex(index: number, activeIndex: number | null, total: number): number {
  const centerIndex = Math.round((total - 1) / 2);
  const leftSecond = 1;
  const rightSecond = total - 2;
  const isCornerHover = activeIndex === 0 || activeIndex === total - 1;

  const baseLayer: Record<number, number> = {
    [0]: 10,
    [leftSecond]: 20,
    [centerIndex]: 40,
    [rightSecond]: 20,
    [total - 1]: 10,
  };

  if (activeIndex === null) {
    return baseLayer[index] ?? 10;
  }
  if (isCornerHover) {
    return baseLayer[index] ?? 10;
  }
  if (activeIndex === centerIndex) {
    return baseLayer[index] ?? 10;
  }

  if (activeIndex < centerIndex) {
    if (index === centerIndex) {
      return 40;
    }
    if (index === activeIndex) {
      return 35;
    }
    if (index === rightSecond) {
      return 22;
    }
    if (index === total - 1) {
      return 15;
    }

    return baseLayer[index] ?? 10;
  }

  if (index === activeIndex) {
    return 35;
  }
  if (index < activeIndex) {
    return baseLayer[index] ?? 30;
  }
  if (index === total - 1) {
    return 10;
  }

  return 15;
}

/** Pose and stacking for card `index` in the exact 5-card desktop layout. */
export function getExactPose(index: number, hovered: number | null) {
  const pose = hovered === null ? REST_LAYOUT[index] : HOVER_LAYOUT[hovered]?.[index];
  const centerIndex = Math.round((REST_LAYOUT.length - 1) / 2);

  return { pose: pose ?? REST_LAYOUT[index], zIndex: 20 - Math.abs(index - centerIndex) };
}

/** Pose and stacking for card `index` in the formula-based fan of `total` cards. */
export function getFormulaPose(index: number, hovered: number | null, total: number) {
  const fan = MOBILE_FAN;
  const centerIndex = Math.round((total - 1) / 2);
  const center = (total - 1) / 2;
  const activeForMath = hovered ?? centerIndex;
  const isDefaultCenter = hovered === null;
  const isCornerHover = hovered === 0 || hovered === total - 1;

  const offset = index - center;
  const baseScale = Math.max(0.72, 1 - Math.abs(offset) * fan.scaleDecay);
  const baseRotate = offset * fan.rotationIntensity;
  let x = offset * fan.spacing;
  let y = 0;
  let rotate = baseRotate;
  let scale = baseScale;

  if (hovered === index) {
    scale = baseScale * fan.hoverBoost;
    y = -fan.hoverLift;
    if (isCornerHover) {
      if (index === 0) {
        x -= fan.cornerSlide;
      }
      if (index === total - 1) {
        x += fan.cornerSlide;
      }
    }
  } else if (!isDefaultCenter && isCornerHover) {
    if (activeForMath === 0 && index === 1) {
      x += fan.cornerNeighborShift;
      rotate = baseRotate + 3;
    } else if (activeForMath === total - 1 && index === total - 2) {
      x -= fan.cornerNeighborShift;
      rotate = baseRotate - 3;
    }
  } else if (!isDefaultCenter) {
    if (index === activeForMath - 1) {
      x -= fan.hoverSpread;
      rotate = baseRotate - 4;
    } else if (index === activeForMath + 1) {
      x += fan.hoverSpread;
      rotate = baseRotate + 4;
    } else if (index < activeForMath - 1) {
      x += (activeForMath - 1 - index) * fan.hoverTighten;
    } else if (index > activeForMath + 1 && activeForMath > centerIndex) {
      x -= (index - activeForMath - 1) * fan.hoverTighten;
    } else if (index > activeForMath + 1 && activeForMath < centerIndex) {
      x += (index - activeForMath - 1) * 10;
    }
  }

  return { pose: { x, y, rotate, scale }, zIndex: getMobileZIndex(index, hovered, total) };
}
