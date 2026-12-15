export type StoryTimeline = {
  /** px where this step's picture starts to reveal; 0 for the first step. */
  reveal: number;
  /** px where the next step's reveal starts; null for the last step. */
  next: number | null;
  /** One step's share of the pinned scroll, px. */
  period: number;
};

/**
 * Pinned-story timing for step `index` of `count` over `length` px of scroll. Step k reveals at (k-2+0.7) periods;
 * the picture takes 0.5 period, the zoom 0.6, the copy fades in over 0.3 to 0.55 and out over 0.2 once the next step starts.
 */
export function storyTimeline(index: number, count: number, length: number): StoryTimeline {
  const period = length / count;

  return {
    next: index < count - 1 ? (index + 0.7) * period : null,
    period,
    reveal: index === 0 ? 0 : (index - 1 + 0.7) * period,
  };
}

/** Input and output stops for a step's copy: it rises in, holds, then lifts away (24px each way). */
export function textStops(index: number, { next, period, reveal }: StoryTimeline) {
  const enterFrom = reveal + 0.3 * period;
  const enterTo = reveal + 0.55 * period;
  const leaveTo = next === null ? 0 : next + 0.2 * period;
  const entering = index > 0;
  const leaving = next !== null;

  const input: number[] = [];
  const opacity: number[] = [];
  const y: number[] = [];
  if (entering) {
    input.push(enterFrom, enterTo);
    opacity.push(0, 1);
    y.push(24, 0);
  } else {
    input.push(0);
    opacity.push(1);
    y.push(0);
  }
  if (leaving) {
    input.push(next, leaveTo);
    opacity.push(1, 0);
    y.push(0, -24);
  }

  return { input, opacity, y };
}
