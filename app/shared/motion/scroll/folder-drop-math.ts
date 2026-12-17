export type FolderDropPose = { rotate: number; x: number; y: number };

export type FolderDropItem = {
  alt: string;
  /** Scroll progress (0 to 1) at which this item sets off. Later items lag behind earlier ones. */
  delay: number;
  /** Where the item rests before it moves, in stage units. */
  from: FolderDropPose;
  id: string;
  /** Rendered width of the picture in stage units (any glow in the picture included). */
  size: number;
  src: string;
  /** Where it ends up, inside the folder. */
  to: FolderDropPose;
};

/** Share of the scroll one item takes to travel from its start to the folder. */
export const DROP_SPAN = 0.72;

/** How far, in stage units, an item bobs up and down while it waits. */
export const BOB_AMPLITUDE = 6;

export const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
export const smooth = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
export const soft = (t: number) => t * t * (3 - 2 * t);

export function bezier(t: number, a: number, b: number, c: number, d: number) {
  const u = 1 - t;
  return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d;
}

/** 0 to 1: how far this item has travelled for the given scroll progress. */
export function dropRaw(progress: number, delay: number) {
  return clamp01((progress - delay) / DROP_SPAN);
}

export type FolderDropFrame = { rotate: number; scale: number; x: number; y: number };

/**
 * Pose of one item. It leaves downward, then curves in from above the folder (the control points push the path 260
 * below its start and 420 above its end), turns to its resting angle and shrinks to `endScale`. `bob` is a signed
 * offset that fades out as soon as the item starts to move.
 */
export function dropPose(
  item: FolderDropItem,
  raw: number,
  bob: number,
  endScale: number,
): FolderDropFrame {
  const t = soft(raw);
  const { from, to } = item;

  return {
    rotate: from.rotate + (to.rotate - from.rotate) * t,
    scale: 1 - (1 - endScale) * t,
    x: bezier(t, from.x, from.x, to.x, to.x),
    y: bezier(t, from.y, from.y + 260, to.y - 420, to.y) + bob * (1 - smooth(clamp01(raw * 4))),
  };
}

/** 0 to 1: average of how far every item has travelled. Drives the camera. */
export function averageDrop(progress: number, items: readonly FolderDropItem[]) {
  if (items.length === 0) return 0;
  const sum = items.reduce((total, item) => total + soft(dropRaw(progress, item.delay)), 0);
  return sum / items.length;
}

/** The folder dips a little each time an item lands: a pulse over the last tenth of each item's trip. */
export function landingBump(progress: number, items: readonly FolderDropItem[]) {
  return items.reduce((total, item) => {
    const k = (dropRaw(progress, item.delay) - 0.9) / 0.1;
    return k > 0 && k < 1 ? total + Math.sin(Math.PI * k) : total;
  }, 0);
}
