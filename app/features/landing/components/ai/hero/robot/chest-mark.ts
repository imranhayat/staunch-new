import { ExtrudeGeometry, Path, Shape } from 'three';

import { CHEST_MARK_HOLES, CHEST_MARK_OUTLINE } from './chest-mark-data';

/** The emblem is drawn on an 810 by 610 canvas and scaled to 0.42 units across. */
const SCALE = 0.42 / 810;
const CENTER_X = 405;
const CENTER_Y = 305;
const DEPTH = 0.03;

function trace<T extends Path>(points: readonly number[], path: T): T {
  path.moveTo((points[0] - CENTER_X) * SCALE, (CENTER_Y - points[1]) * SCALE);

  for (let i = 2; i < points.length; i += 2) {
    path.lineTo((points[i] - CENTER_X) * SCALE, (CENTER_Y - points[i + 1]) * SCALE);
  }

  return path;
}

export function createChestMarkGeometry() {
  const shape = trace(CHEST_MARK_OUTLINE, new Shape());
  shape.holes.push(...CHEST_MARK_HOLES.map((hole) => trace(hole, new Path())));

  return new ExtrudeGeometry(shape, { depth: DEPTH, bevelEnabled: false });
}
