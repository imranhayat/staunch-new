import { motion } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';

import { useStableCallback } from '@/shared/lib/use-latest-ref';
import { cn } from '@/shared/lib/utils';
import { SLIDE_SPRING } from '@/shared/motion/constants';
import { useAutoplayInterval } from '@/shared/motion/hooks';
import { useReducedMotion } from '@/shared/ui/motion';

export type ScaleSlideshowSlide = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
};

export type ScaleSlideshowProps = {
  slides: ScaleSlideshowSlide[];
  /** Milliseconds each slide stays before the next scales in. */
  intervalMs?: number;
  /** Wait this long after the page has loaded (and the images are ready) before autoplay starts. */
  startDelayMs?: number;
  /** Aspect ratio of the frame. Pass an empty string when `className` sets the size (an inline slot). */
  aspectClassName?: string;
  /** Corner radius of the frame and every slide. */
  roundedClassName?: string;
  className?: string;
  /** CSS perspective in px on the frame. */
  perspective?: number;
  /** Fires with the new index each time the slideshow advances. */
  onSlideChange?: (index: number) => void;
  /** Hold the current slide while the pointer is over the frame. */
  pauseOnHover?: boolean;
  /** Start autoplay only after the first two images have decoded. */
  waitForImages?: boolean;
};

type Role = 'active' | 'outgoing' | 'prefetch';

const ROLE_STYLE: Record<Role, { origin: string; zIndex: number }> = {
  active: { origin: '0% 50%', zIndex: 2 },
  outgoing: { origin: '100% 50%', zIndex: 1 },
  prefetch: { origin: '0% 50%', zIndex: 0 },
};

const ROLE_ANIMATE: Record<Role, { scale: number; opacity: number }> = {
  active: { scale: 1, opacity: 1 },
  outgoing: { scale: 0.5, opacity: 1 },
  prefetch: { scale: 0.5, opacity: 0 },
};

const SLIDE_TRANSITION = { ...SLIDE_SPRING, opacity: { duration: 0.15 } };

function decodeImage(src: string) {
  return new Promise<void>((resolve) => {
    const image = new Image();
    image.src = src;
    if (typeof image.decode === 'function') {
      image.decode().then(
        () => resolve(),
        () => resolve(),
      );
    } else {
      image.onload = () => resolve();
      image.onerror = () => resolve();
    }
  });
}

/** True once the first two images have decoded (immediately when `wait` is false). */
function useImagesReady(wait: boolean, first?: string, second?: string) {
  const [decoded, setDecoded] = useState(false);

  useEffect(() => {
    if (!wait) {
      return;
    }

    let cancelled = false;
    const sources = [first, second].filter((src): src is string => Boolean(src));
    void Promise.all(sources.map(decodeImage)).then(() => {
      if (!cancelled) {
        setDecoded(true);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [wait, first, second]);

  return !wait || decoded;
}

function roleOf(i: number, index: number, previous: number | null, next: number): Role | null {
  if (i === index) {
    return 'active';
  }
  if (i === previous) {
    return 'outgoing';
  }
  if (i === next) {
    return 'prefetch';
  }

  return null;
}

/**
 * Auto-advancing slideshow where the next slide scales 0.5 to 1 from the left edge while the last one
 * shrinks away to the right. Catalog name: scale-slideshow.
 */
export function ScaleSlideshow({
  slides,
  intervalMs = 500,
  startDelayMs = 900,
  aspectClassName = 'aspect-video',
  roundedClassName = 'rounded-2xl',
  className,
  perspective = 1200,
  onSlideChange,
  pauseOnHover = false,
  waitForImages = true,
}: ScaleSlideshowProps) {
  const reduced = useReducedMotion();
  const rootRef = useRef<HTMLSpanElement>(null);
  const hoveredRef = useRef(false);
  const [{ index, previous }, setState] = useState<{ index: number; previous: number | null }>({
    index: 0,
    previous: null,
  });
  const count = slides.length;
  const next = (index + 1) % Math.max(count, 1);
  const ready = useImagesReady(waitForImages, slides[0]?.src, slides[1]?.src);
  const notify = useStableCallback((i: number) => onSlideChange?.(i));
  const notifiedRef = useRef(index);

  const setHovered = (value: boolean) => {
    hoveredRef.current = value;
  };

  const tick = useCallback(() => {
    if (hoveredRef.current) {
      return;
    }
    setState((state) => ({ index: (state.index + 1) % count, previous: state.index }));
  }, [count]);

  useAutoplayInterval(tick, {
    intervalMs,
    startDelayMs,
    rootRef,
    enabled: ready && count > 1,
  });

  useEffect(() => {
    if (notifiedRef.current !== index) {
      notifiedRef.current = index;
      notify(index);
    }
  }, [index, notify]);

  const frameClass = cn(
    'relative block overflow-hidden',
    aspectClassName,
    roundedClassName,
    className,
  );
  const first = slides[0];

  if (reduced || !first) {
    return (
      <span ref={rootRef} className={frameClass}>
        {first ? (
          <img
            src={first.src}
            alt={first.alt}
            width={first.width}
            height={first.height}
            className="absolute inset-0 size-full object-cover"
          />
        ) : null}
      </span>
    );
  }

  return (
    <span
      ref={rootRef}
      className={frameClass}
      style={{ perspective }}
      onPointerEnter={pauseOnHover ? () => setHovered(true) : undefined}
      onPointerLeave={pauseOnHover ? () => setHovered(false) : undefined}
    >
      {slides.map((slide, i) => {
        const role = roleOf(i, index, previous, next);
        if (!role) {
          return null;
        }
        const { origin, zIndex } = ROLE_STYLE[role];

        return (
          <motion.span
            key={i}
            className={cn('absolute inset-0 block overflow-hidden', roundedClassName)}
            initial={false}
            animate={ROLE_ANIMATE[role]}
            transition={SLIDE_TRANSITION}
            style={{ transformOrigin: origin, zIndex }}
            aria-hidden={role !== 'active'}
          >
            <img
              src={slide.src}
              alt={role === 'active' ? slide.alt : ''}
              width={slide.width}
              height={slide.height}
              loading={i === 0 || i === next ? 'eager' : 'lazy'}
              fetchPriority={i === 0 ? 'high' : undefined}
              decoding="async"
              className="absolute inset-0 size-full object-cover"
            />
          </motion.span>
        );
      })}
    </span>
  );
}
