import { cn } from '@/shared/lib/utils';

import {
  tileClass,
  tileIconClass,
  tileLabelClass,
  tileNoteClass,
  tilesClass,
  tileTextClass,
  tileToneClass,
  tileValueClass,
} from './constants';
import type { StatTileProps, StatTilesProps } from './types';

/** The overview row of a management screen: 3 or 4 tiles laid out evenly. */
export function StatTiles({ className, ...props }: StatTilesProps) {
  return <div {...props} className={cn(tilesClass, className)} data-slot="stat-tiles" />;
}

/** Carries its own white surface, so it does not go inside a card. */
export function StatTile({
  className,
  icon,
  label,
  note,
  tone = 'brand',
  value,
  ...props
}: StatTileProps) {
  return (
    <div
      {...props}
      className={cn(tileClass, tileToneClass[tone], className)}
      data-slot="stat-tile"
      data-tone={tone === 'brand' ? undefined : tone}
    >
      <span className={tileIconClass} data-slot="stat-tile-icon">
        {icon}
      </span>
      <div className={tileTextClass} data-slot="stat-tile-text">
        <span className={tileLabelClass}>{label}</span>
        <strong className={tileValueClass}>{value}</strong>
        {note ? <span className={tileNoteClass}>{note}</span> : null}
      </div>
    </div>
  );
}
