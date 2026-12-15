import { motion, type MotionValue, useScroll, useTransform } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

import { useReducedMotion } from '@/shared/ui/motion';

import {
  COMPLIANCE_BADGES,
  COMPLIANCE_FOLDER,
  type ComplianceBadge,
} from '../../../healthtech-compliance-content';

/** Stage coordinates from the design, in a 1440 x 1436 box: where each badge rests and where the folder is. */
const STAGE = { height: 1436, width: 1440 } as const;
const FOLDER = { cx: 720, cy: 1324, width: 284 } as const;
const BADGES: Record<string, { cx: number; cy: number; rotate: number; width: number }> = {
  hipaa: { cx: 418, cy: 384, rotate: -15, width: 491 },
  hitrust: { cx: 745, cy: 232, rotate: 0, width: 452 },
  hl7: { cx: 1088, cy: 390, rotate: 23, width: 506 },
  soc: { cx: 773, cy: 574, rotate: 0, width: 452 },
};

const pct = (value: number, total: number) => `${(value / total) * 100}%`;

/**
 * Progress runs while the stage scrolls up to the middle of the screen. When the stage is shorter than half the
 * screen (phones), that end point comes before the usual start point and progress would run backwards, so the
 * start is moved down the screen instead.
 */
type ScrollOffset = NonNullable<NonNullable<Parameters<typeof useScroll>[0]>['offset']>;

const TALL_OFFSET: ScrollOffset = ['start start', 'end 0.5'];
const SHORT_OFFSET: ScrollOffset = ['start 0.6', 'end 0.5'];

function useStageWidth() {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState<number>(STAGE.width);
  const [short, setShort] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const measure = () => {
      setWidth(node.clientWidth);
      setShort(node.clientHeight <= window.innerHeight * 0.55);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    window.addEventListener('resize', measure);
    measure();
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  return { ref, short, width };
}

interface FallingBadgeProps {
  badge: ComplianceBadge;
  order: number;
  progress: MotionValue<number>;
  scale: number;
  still: boolean;
}

/** A badge rests at its place, then slides into the folder, shrinking and fading as it drops in. */
function FallingBadge({ badge, order, progress, scale, still }: FallingBadgeProps) {
  const spot = BADGES[badge.id];
  const start = 0.05 + order * 0.04;
  const local = useTransform(progress, [start, 0.9], [0, 1], { clamp: true });
  const x = useTransform(local, (value) => (FOLDER.cx - (spot?.cx ?? 0)) * value * scale);
  const y = useTransform(local, (value) => (FOLDER.cy - 60 - (spot?.cy ?? 0)) * value * scale);
  const size = useTransform(local, [0, 1], [1, 0.3]);
  const opacity = useTransform(local, [0, 0.75, 1], [1, 1, 0]);
  const rotate = useTransform(local, [0, 1], [spot?.rotate ?? 0, 0]);

  if (!spot) return null;

  return (
    <motion.img
      alt={badge.alt}
      className="absolute max-w-none -translate-1/2"
      decoding="async"
      height={560}
      loading="lazy"
      src={badge.src}
      style={{
        left: pct(spot.cx, STAGE.width),
        top: pct(spot.cy, STAGE.height),
        width: pct(spot.width, STAGE.width),
        ...(still ? { rotate: spot.rotate } : { opacity, rotate, scale: size, x, y }),
      }}
      width={560}
    />
  );
}

export function ComplianceStage() {
  const { ref, short, width } = useStageWidth();
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    offset: short ? SHORT_OFFSET : TALL_OFFSET,
    target: ref,
  });
  const scale = width / STAGE.width;

  return (
    <div className="relative mx-auto aspect-[1440/1436] w-full max-w-360" ref={ref}>
      {COMPLIANCE_BADGES.map((badge, order) => (
        <FallingBadge
          badge={badge}
          key={badge.id}
          order={order}
          progress={scrollYProgress}
          scale={scale}
          still={Boolean(reduced)}
        />
      ))}
      <img
        alt={COMPLIANCE_FOLDER.alt}
        aria-hidden
        className="absolute max-w-none -translate-1/2"
        decoding="async"
        height={COMPLIANCE_FOLDER.height}
        loading="lazy"
        src={COMPLIANCE_FOLDER.src}
        style={{
          left: pct(FOLDER.cx, STAGE.width),
          top: pct(FOLDER.cy, STAGE.height),
          width: pct(FOLDER.width, STAGE.width),
        }}
        width={COMPLIANCE_FOLDER.width}
      />
    </div>
  );
}
