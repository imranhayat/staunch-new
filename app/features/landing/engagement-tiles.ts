export type TileShape = 'circle' | 'diamond' | 'square';
export type TileFill = 'none' | 'solid' | 'hatch';

export interface EngagementTile {
  /** Seconds into its pulse the tile starts, so the grid never beats in unison. */
  delay: number;
  /** Seconds for one pulse. */
  duration: number;
  fill: TileFill;
  shape: TileShape;
  x: number;
  y: number;
}

export const ENGAGEMENT_TILES: readonly EngagementTile[] = [
  { delay: 2.6, duration: 2.57, fill: 'none', shape: 'circle', x: 44, y: 96 },
  { delay: 0.23, duration: 3.62, fill: 'none', shape: 'diamond', x: 74, y: 96 },
  { delay: 0.36, duration: 3.42, fill: 'none', shape: 'circle', x: 134, y: 96 },
  { delay: 2.52, duration: 3.8, fill: 'none', shape: 'circle', x: 164, y: 96 },
  { delay: 0.19, duration: 4.46, fill: 'none', shape: 'circle', x: 224, y: 96 },
  { delay: 0.47, duration: 3.14, fill: 'none', shape: 'circle', x: 44, y: 126 },
  { delay: 2.33, duration: 3.93, fill: 'none', shape: 'circle', x: 74, y: 126 },
  { delay: 0.25, duration: 2.54, fill: 'solid', shape: 'square', x: 103.5, y: 125.5 },
  { delay: 3.11, duration: 3.52, fill: 'none', shape: 'square', x: 133.5, y: 125.5 },
  { delay: 0.99, duration: 2.83, fill: 'solid', shape: 'diamond', x: 164, y: 126 },
  { delay: 1.2, duration: 3.59, fill: 'none', shape: 'circle', x: 194, y: 126 },
  { delay: 2.44, duration: 2.58, fill: 'solid', shape: 'diamond', x: 224, y: 126 },
  { delay: 0.61, duration: 3.57, fill: 'solid', shape: 'circle', x: 44, y: 156 },
  { delay: 3.16, duration: 4.36, fill: 'hatch', shape: 'square', x: 103.5, y: 155.5 },
  { delay: 1.99, duration: 4.31, fill: 'hatch', shape: 'diamond', x: 134, y: 156 },
  { delay: 2.92, duration: 3.14, fill: 'none', shape: 'circle', x: 224, y: 156 },
  { delay: 2.87, duration: 4.53, fill: 'solid', shape: 'diamond', x: 44, y: 186 },
  { delay: 0.67, duration: 2.68, fill: 'solid', shape: 'diamond', x: 74, y: 186 },
  { delay: 0.99, duration: 3.34, fill: 'solid', shape: 'circle', x: 134, y: 186 },
  { delay: 1.8, duration: 3.72, fill: 'none', shape: 'circle', x: 164, y: 186 },
  { delay: 1.11, duration: 3.4, fill: 'hatch', shape: 'diamond', x: 194, y: 186 },
  { delay: 0.6, duration: 2.82, fill: 'none', shape: 'diamond', x: 224, y: 186 },
  { delay: 1.94, duration: 3.81, fill: 'none', shape: 'circle', x: 44, y: 216 },
  { delay: 1.68, duration: 3.29, fill: 'none', shape: 'circle', x: 74, y: 216 },
  { delay: 3.44, duration: 4.68, fill: 'solid', shape: 'circle', x: 104, y: 216 },
  { delay: 3.6, duration: 4.27, fill: 'none', shape: 'circle', x: 134, y: 216 },
  { delay: 1.59, duration: 3.35, fill: 'none', shape: 'square', x: 163.5, y: 215.5 },
  { delay: 0.76, duration: 4.76, fill: 'none', shape: 'diamond', x: 194, y: 216 },
  { delay: 2.4, duration: 2.65, fill: 'solid', shape: 'circle', x: 224, y: 216 },
  { delay: 3.8, duration: 3.87, fill: 'none', shape: 'square', x: 43.5, y: 245.5 },
  { delay: 2.54, duration: 4.69, fill: 'none', shape: 'diamond', x: 104, y: 246 },
  { delay: 0.46, duration: 3.57, fill: 'none', shape: 'diamond', x: 134, y: 246 },
  { delay: 1.25, duration: 2.75, fill: 'none', shape: 'diamond', x: 164, y: 246 },
  { delay: 3.32, duration: 2.79, fill: 'none', shape: 'diamond', x: 194, y: 246 },
];
