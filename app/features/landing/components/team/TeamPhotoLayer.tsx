import type { CSSProperties } from 'react';

import type { TeamPhoto } from '../../closing-types';

const percent = (value: number) => `${value * 100}%`;

/** Places the full photo so only the Figma crop rectangle shows inside the rounded box. */
function cropStyle({ h, w, x, y }: NonNullable<TeamPhoto['crop']>): CSSProperties {
  return {
    height: percent(1 / h),
    left: percent(-x / w),
    top: percent(-y / h),
    width: percent(1 / w),
  };
}

export function TeamPhotoLayer({ decorative, photo }: { decorative: boolean; photo: TeamPhoto }) {
  return (
    <div
      className="relative shrink-0 overflow-hidden rounded-2xl bg-neutral-200 dark:bg-neutral-1600 lg:rounded-2xl"
      style={{
        height: photo.height ? `calc(${photo.height}px * var(--s))` : '100%',
      }}
    >
      <img
        alt={decorative ? '' : photo.alt}
        className={photo.crop ? 'absolute max-w-none' : 'size-full object-cover'}
        draggable={false}
        loading="lazy"
        src={photo.src}
        style={photo.crop ? cropStyle(photo.crop) : undefined}
      />
    </div>
  );
}
