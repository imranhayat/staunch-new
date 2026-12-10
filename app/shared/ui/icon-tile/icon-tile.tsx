import type { IconTileProps } from './types';
import { getIconTileClassName } from './utils';

/** Tinted holder for an icon: the leading visual of rows, cards, dialogs and empty states. */
export function IconTile({
  bordered = false,
  children,
  className,
  shape = 'square',
  size = 'lg',
  tone = 'brand',
  ...props
}: IconTileProps) {
  return (
    <span
      {...props}
      className={getIconTileClassName({ bordered, className, shape, size, tone })}
      data-shape={shape}
      data-size={size}
      data-slot="icon-tile"
      data-tone={tone}
    >
      {children}
    </span>
  );
}
