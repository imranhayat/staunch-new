import { motion, type MotionValue, useTransform } from 'motion/react';
import { useId } from 'react';

import {
  BOB_AMPLITUDE,
  dropPose,
  dropRaw,
  type FolderDropItem,
  landingBump,
} from './folder-drop-math';

const FOLDER_SIZE = { height: 199, width: 268 } as const;

/** Outline of the folder's front panel: a tab on the left, a straight edge on the right. */
const FOLDER_PATH =
  'M2.18258 23.9664L20.6302 179.21C21.8025 189.076 30.1678 196.506 40.1029 196.506H232.21C242.175 196.506 250.556 189.032 251.692 179.132L265.071 62.5169C266.406 50.8776 257.305 40.672 245.589 40.672H124.582C116.405 40.672 109.087 35.5992 106.219 27.943L101.283 14.7718C98.4144 7.11553 91.0963 2.04272 82.9203 2.04272H21.6553C9.9079 2.04272 0.796387 12.3011 2.18258 23.9664Z';

type DropBadgeProps = {
  endScale: number;
  index: number;
  item: FolderDropItem;
  progress: MotionValue<number>;
  /** 1 on wide screens; below 1 the badge's distance from the stage centre is multiplied by it. */
  spread: MotionValue<number>;
  stageWidth: number;
  time: MotionValue<number>;
};

/** One badge: waits and bobs, then sets off and curves into the folder, turning and shrinking on the way. */
export function DropBadge({
  endScale,
  index,
  item,
  progress,
  spread,
  stageWidth,
  time,
}: DropBadgeProps) {
  const pose = useTransform([progress, time, spread], ([p, ms, share]: number[]) => {
    const frame = dropPose(
      item,
      dropRaw(p ?? 0, item.delay),
      Math.sin((ms ?? 0) / 1100 + index * 1.7) * BOB_AMPLITUDE,
      endScale,
    );
    const centre = stageWidth / 2;
    return { ...frame, x: centre + (frame.x - centre) * (share ?? 1) };
  });
  const x = useTransform(pose, (value) => value.x);
  const y = useTransform(pose, (value) => value.y);
  const rotate = useTransform(pose, (value) => value.rotate);
  const scale = useTransform(pose, (value) => value.scale);

  return (
    <motion.img
      alt={item.alt}
      className="pointer-events-none absolute top-0 left-0 max-w-none -translate-1/2 select-none will-change-transform"
      decoding="async"
      draggable={false}
      height={item.size}
      loading="lazy"
      src={item.src}
      style={{ rotate, scale, width: item.size, x, y }}
      width={item.size}
    />
  );
}

type GlassFolderProps = {
  items: readonly FolderDropItem[];
  progress: MotionValue<number>;
  x: number;
  y: number;
};

/** Frosted front panel of the folder. It sits over the badges, so they look dropped inside, and dips as each lands. */
export function GlassFolder({ items, progress, x, y }: GlassFolderProps) {
  const gradientId = `folder-edge-${useId().replace(/:/g, '')}`;
  const bump = useTransform(progress, (value) => landingBump(value, items));
  const scaleX = useTransform(bump, (value) => 1 + value * 0.012);
  const scaleY = useTransform(bump, (value) => 1 - value * 0.018);

  return (
    <motion.div
      aria-hidden
      className="absolute"
      style={{
        height: FOLDER_SIZE.height,
        left: x,
        originX: 0.5,
        originY: 1,
        scaleX,
        scaleY,
        top: y,
        width: FOLDER_SIZE.width,
      }}
    >
      <div
        className="absolute inset-0 backdrop-blur-sm"
        style={{ clipPath: `path('${FOLDER_PATH}')` }}
      />
      <svg
        className="absolute top-0 left-0 text-white"
        height={FOLDER_SIZE.height}
        viewBox={`0 0 ${FOLDER_SIZE.width} ${FOLDER_SIZE.height}`}
        width={FOLDER_SIZE.width}
      >
        <defs>
          <linearGradient
            gradientUnits="userSpaceOnUse"
            id={gradientId}
            x1="0"
            x2="0"
            y1="2"
            y2="196"
          >
            <stop stopColor="currentColor" />
            <stop offset="1" stopColor="currentColor" stopOpacity={0} />
          </linearGradient>
        </defs>
        <path
          d={FOLDER_PATH}
          fill="currentColor"
          fillOpacity={0.8}
          stroke={`url(#${gradientId})`}
          strokeWidth={4.085}
        />
      </svg>
    </motion.div>
  );
}
