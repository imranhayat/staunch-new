import { useLayoutEffect, useRef, useState } from 'react';

import { cn } from '@/shared/lib/utils';
import { UserIcon } from '@/shared/ui/icons';
import { Typography } from '@/shared/ui/Typography';

import {
  fallbackIconClass,
  imageClass,
  initialsVariant,
  initialsWeightClass,
  toneClass,
  unknownClass,
} from './constants';
import type { AvatarProps } from './types';
import { getAvatarClassName, getInitials, isSvgSrc, resolveAvatarSize } from './utils';

export function Avatar({
  alt = '',
  children,
  className,
  shape = 'circular',
  size: sizeProp = '40',
  src,
  tone = 'brand',
  ...props
}: AvatarProps) {
  const size = resolveAvatarSize(sizeProp);
  const [failedSrc, setFailedSrc] = useState<string>();
  const imageRef = useRef<HTMLImageElement>(null);
  const showImage = Boolean(src) && src !== failedSrc;
  const initials = getInitials(children);

  useLayoutEffect(() => {
    const image = imageRef.current;

    // Load and error events that fire before hydration are not replayed.
    // A broken src can fall back here; a photo that already loaded stays visible.
    // SVGs without intrinsic dimensions report naturalWidth 0 even when loaded.
    if (image && src && image.complete && image.naturalWidth === 0 && !isSvgSrc(src)) {
      setFailedSrc(src);
    }
  }, [src]);

  return (
    <span
      {...props}
      className={cn(
        getAvatarClassName(size, shape, className),
        !showImage && initials && toneClass[tone],
        !showImage && !initials && !children && unknownClass,
      )}
      data-shape={shape}
      data-size={size}
      data-slot="avatar"
      data-tone={!showImage && initials ? tone : undefined}
    >
      {showImage ? (
        <img
          ref={imageRef}
          alt={alt}
          className={imageClass}
          onError={() => setFailedSrc(src)}
          src={src}
        />
      ) : initials ? (
        <Typography
          as="span"
          className={cn(
            'block max-w-full',
            initialsWeightClass,
            initials.length > 2 ? 'truncate' : 'whitespace-nowrap',
          )}
          title={initials}
          variant={initialsVariant[size]}
        >
          {initials}
        </Typography>
      ) : children ? (
        children
      ) : (
        <UserIcon aria-hidden="true" className={fallbackIconClass} data-slot="avatar-fallback" />
      )}
    </span>
  );
}
