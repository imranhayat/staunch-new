import { cn } from '@/shared/lib/utils';

import {
  borderedClass,
  borderedNeutralClass,
  circleRadiusClass,
  iconTileClass,
  sizeClass,
  squareRadiusClass,
  toneClass,
} from './constants';
import type { IconTileShape, IconTileSize, IconTileTone } from './types';

export function getIconTileClassName({
  bordered,
  className,
  shape,
  size,
  tone,
}: {
  bordered: boolean;
  className?: string;
  shape: IconTileShape;
  size: IconTileSize;
  tone: IconTileTone;
}) {
  return cn(
    iconTileClass,
    sizeClass[size],
    shape === 'circle' ? circleRadiusClass : squareRadiusClass[size],
    toneClass[tone],
    bordered && borderedClass,
    bordered && tone === 'neutral' && borderedNeutralClass,
    className,
  );
}
