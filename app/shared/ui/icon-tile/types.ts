import type { ComponentProps } from 'react';

/** Edge length: `sm` 32, `md` 36, `lg` 44. */
export const ICON_TILE_SIZES = ['sm', 'md', 'lg'] as const;

export const ICON_TILE_TONES = [
  'neutral',
  'brand',
  'success',
  'warning',
  'danger',
  'info',
] as const;

export const ICON_TILE_SHAPES = ['square', 'circle'] as const;

export type IconTileSize = (typeof ICON_TILE_SIZES)[number];

export type IconTileTone = (typeof ICON_TILE_TONES)[number];

export type IconTileShape = (typeof ICON_TILE_SHAPES)[number];

export interface IconTileProps extends ComponentProps<'span'> {
  /** Draws a hairline edge and drops the neutral fill. Meant for the neutral tone. */
  bordered?: boolean;
  /** `square` rounds by size (10, 10, 12); `circle` is fully round. */
  shape?: IconTileShape;
  /** `sm` is 32 high, `md` 36, `lg` 44. The icon inside is sized with the tile. */
  size?: IconTileSize;
  tone?: IconTileTone;
}
