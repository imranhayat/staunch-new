import type { IconTileSize, IconTileTone } from './types';

export const iconTileClass = 'box-border grid shrink-0 place-items-center';

export const sizeClass: Record<IconTileSize, string> = {
  sm: 'size-control-sm [&_svg]:size-icon-sm',
  md: 'size-9 [&_svg]:size-icon-sm',
  lg: 'size-hit-min [&_svg]:size-icon-md',
};

export const squareRadiusClass: Record<IconTileSize, string> = {
  sm: 'rounded-row',
  md: 'rounded-row',
  lg: 'rounded-md',
};

export const circleRadiusClass = 'rounded-full';

export const toneClass: Record<IconTileTone, string> = {
  neutral: 'bg-bg-muted text-fg-secondary',
  brand: 'bg-bg-primary-subtle text-fg-accent',
  success: 'bg-bg-success-subtle text-fg-success',
  warning: 'bg-bg-warning-subtle text-fg-warning',
  danger: 'bg-bg-danger-subtle text-fg-danger',
  info: 'bg-bg-info-subtle text-fg-info',
};

export const borderedClass = 'border border-subtle';

export const borderedNeutralClass = 'bg-transparent';
