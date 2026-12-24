import type { CSSProperties, ImgHTMLAttributes } from 'react';

import type { CaseImage } from './types';

type CaseImgProps = Omit<
  ImgHTMLAttributes<HTMLImageElement>,
  'alt' | 'height' | 'src' | 'width'
> & {
  image: CaseImage;
  /** Above the fold: fetch now and decode first. */
  priority?: boolean;
};

/** Image with its intrinsic size and the lazy-loading defaults used across the case study pages. */
export function CaseImg({ className, image, priority = false, style, ...props }: CaseImgProps) {
  return (
    <img
      sizes={image.smallSrc ? '(max-width: 699px) 100vw, 1200px' : undefined}
      {...props}
      alt={image.alt}
      className={className}
      decoding="async"
      fetchPriority={priority ? 'high' : undefined}
      height={image.height}
      loading={priority ? 'eager' : 'lazy'}
      src={image.src}
      srcSet={image.smallSrc ? `${image.smallSrc} 800w, ${image.src} ${image.width}w` : undefined}
      style={
        {
          objectPosition: image.position,
          ...(image.viewBox ? { objectViewBox: image.viewBox } : null),
          ...style,
        } as CSSProperties
      }
      width={image.width}
    />
  );
}
