import { motion } from 'motion/react';
import { useRef, useState, useSyncExternalStore } from 'react';

import { cn } from '@/shared/lib/utils';
import { FAN_EASE } from '@/shared/motion/constants';
import { useReducedMotion } from '@/shared/ui/motion';

import {
  DESKTOP_CARD,
  type FanCardSize,
  getExactPose,
  getFormulaPose,
  MOBILE_CARD,
  REST_LAYOUT,
} from './fan-carousel-layout';

export type FanCarouselImage = { src: string; alt: string };

export type FanCarouselProps = {
  images: FanCarouselImage[];
  /** Card box used from 768px up with exactly five images (the captured layout). */
  desktopCard?: FanCardSize;
  /** Card box used below 768px, or when the image count is not five. */
  mobileCard?: FanCardSize;
  className?: string;
};

const QUERY = '(min-width: 768px)';
const TRANSITION = { duration: 0.5, ease: FAN_EASE };
const NO_TRANSITION = { duration: 0 };

function subscribe(onChange: () => void) {
  const media = window.matchMedia(QUERY);
  media.addEventListener('change', onChange);

  return () => media.removeEventListener('change', onChange);
}

function useMinMd() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
}

/**
 * Cards fanned out like a hand; hovering (or tapping) one lifts it and reflows the rest. Catalog name: fan-carousel.
 */
export function FanCarousel({
  images,
  desktopCard = DESKTOP_CARD,
  mobileCard = MOBILE_CARD,
  className,
}: FanCarouselProps) {
  const reduced = useReducedMotion();
  const isMd = useMinMd();
  const [hovered, setHovered] = useState<number | null>(null);
  const pointerType = useRef('mouse');
  const exact = isMd && images.length === REST_LAYOUT.length;
  const { cardWidth, cardHeight, borderRadius, containerHeight } = exact ? desktopCard : mobileCard;
  const active = reduced ? null : hovered;

  return (
    <div
      className={cn(
        'relative mx-auto flex w-full max-w-[900px] items-center justify-center overflow-visible',
        className,
      )}
      style={{ perspective: 1400, height: containerHeight }}
    >
      {images.map((image, index) => {
        const { pose, zIndex } = exact
          ? getExactPose(index, active)
          : getFormulaPose(index, active, images.length);

        return (
          <motion.div
            key={index}
            className="absolute top-1/2 left-1/2 overflow-hidden shadow-site-node"
            style={{
              width: cardWidth,
              height: cardHeight,
              borderRadius,
              marginTop: -cardHeight / 2,
              marginLeft: -cardWidth / 2,
              zIndex,
              transformOrigin: 'center center',
            }}
            initial={false}
            animate={pose}
            transition={reduced ? NO_TRANSITION : TRANSITION}
            onPointerDown={(event) => {
              pointerType.current = event.pointerType;
            }}
            onPointerEnter={(event) => {
              if (event.pointerType === 'mouse') {
                setHovered(index);
              }
            }}
            onPointerLeave={(event) => {
              if (event.pointerType === 'mouse') {
                setHovered(null);
              }
            }}
            onClick={() => {
              if (pointerType.current !== 'mouse') {
                setHovered((current) => (current === index ? null : index));
              }
            }}
          >
            <img
              src={image.src}
              alt={image.alt}
              draggable={false}
              loading="lazy"
              className="size-full object-cover"
            />
          </motion.div>
        );
      })}
    </div>
  );
}
