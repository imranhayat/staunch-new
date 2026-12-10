import { cn } from '@/shared/lib/utils';

import { dsSizeAlias, rectangularRadiusClass, rootClass, sizeClass } from './constants';
import type { AvatarPixelSize, AvatarShape, AvatarSize } from './types';

export function resolveAvatarSize(size: AvatarSize): AvatarPixelSize {
  return size in dsSizeAlias
    ? dsSizeAlias[size as keyof typeof dsSizeAlias]
    : (size as AvatarPixelSize);
}

export function getAvatarClassName(size: AvatarPixelSize, shape: AvatarShape, className?: string) {
  return cn(
    rootClass,
    sizeClass[size],
    shape === 'circular' ? 'rounded-full' : rectangularRadiusClass[size],
    className,
  );
}

export function getInitials(children: unknown) {
  if (typeof children !== 'string') {
    return undefined;
  }

  const initials = children.trim();
  return initials.length > 0 ? initials : undefined;
}

export function isSvgSrc(src: string) {
  return /^data:image\/svg/i.test(src) || /\.svg(?:[?#]|$)/i.test(src);
}
