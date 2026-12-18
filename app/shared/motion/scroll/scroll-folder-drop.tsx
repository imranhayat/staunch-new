import {
  motion,
  type MotionValue,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { type ReactNode, type RefObject, useEffect, useRef } from 'react';

import { cn } from '@/shared/lib/utils';
import { useReducedMotion } from '@/shared/ui/motion';

import { averageDrop, type FolderDropItem } from './folder-drop-math';
import { DropBadge, GlassFolder } from './folder-drop-parts';

export type ScrollFolderDropProps = {
  className?: string;
  /** Title and copy. They sit under the folder and rise with the camera while pinned. */
  children?: ReactNode;
  /** Camera height in stage units at the start and at the end (the centre of the screen). */
  camera?: { end: number; start: number };
  /** Top left of the folder's front panel, in stage units. */
  folder?: { x: number; y: number };
  /** Stage units, from the top of the stage, where the heading starts once the camera has arrived. */
  headingTop?: number;
  items: readonly FolderDropItem[];
  /** How many screen heights of scrolling the stage stays pinned for. */
  scrollScreens?: number;
  /** Size of the drawing the poses are given in; the stage is scaled to fit the screen. */
  stage?: { height: number; viewport: { height: number; width: number }; width: number };
};

const DEFAULT_STAGE = {
  height: 1660,
  viewport: { height: 900, width: 1440 },
  width: 1440,
} as const;
const DEFAULT_CAMERA = { end: 1400, start: 420 } as const;
const DEFAULT_FOLDER = { x: 585.4, y: 1241.4 } as const;
/** Smallest scale of the stage; below this the picture is cropped at the sides instead of shrinking further. */
const MIN_FIT = 0.36;
/** Width of a badge when it sets off, and the width it has shrunk to inside the folder. */
const START_SIZE = 220;
const REST_SIZE = 94;
/** Bottom of the folder's front panel in the default drawing; the static layout ends just below it. */
const STATIC_HEIGHT = 1480;
/** Width of stage the side badges need to stay whole; on narrower screens their x spread is pulled in to fit. */
const SPREAD_FIT_WIDTH = 1250;

/** Keeps `fit` (stage scale) and `viewHeight` up to date from the size of `ref`. */
function useFit(
  ref: RefObject<HTMLElement | null>,
  stage: NonNullable<ScrollFolderDropProps['stage']>,
  pinned: boolean,
) {
  const fit = useMotionValue(1);
  const viewHeight = useMotionValue<number>(stage.viewport.height);
  const spread = useMotionValue(1);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const measure = () => {
      const width = node.clientWidth;
      const height = node.clientHeight;
      const byWidth = width / stage.width;
      fit.set(
        pinned ? Math.max(MIN_FIT, Math.min(byWidth, height / stage.viewport.height)) : byWidth,
      );
      viewHeight.set(height);
      spread.set(Math.min(1, width / fit.get() / SPREAD_FIT_WIDTH));
    };
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    measure();
    return () => observer.disconnect();
  }, [fit, pinned, ref, spread, stage.viewport.height, stage.width, viewHeight]);

  return { fit, spread, viewHeight };
}

/** Milliseconds clock that only runs while `ref` is on screen; drives the idle bob of the waiting badges. */
function useBobClock(ref: RefObject<HTMLElement | null>, enabled: boolean) {
  const time = useMotionValue(0);
  const visible = useInView(ref);

  useEffect(() => {
    if (!enabled || !visible) return;
    let id = 0;
    const tick = (now: number) => {
      time.set(now);
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [enabled, time, visible]);

  return time;
}

type DropStageProps = {
  camera: NonNullable<ScrollFolderDropProps['camera']>;
  endScale: number;
  fit: MotionValue<number>;
  folder: NonNullable<ScrollFolderDropProps['folder']>;
  items: readonly FolderDropItem[];
  progress: MotionValue<number>;
  spread: MotionValue<number>;
  stage: NonNullable<ScrollFolderDropProps['stage']>;
  time: MotionValue<number>;
  y: MotionValue<number>;
};

/** The drawing itself: soft glow, the badges and the folder front, all placed in stage units and scaled by `fit`. */
function DropStage({
  endScale,
  fit,
  folder,
  items,
  progress,
  spread,
  stage,
  time,
  y,
}: DropStageProps) {
  return (
    <motion.div
      className="absolute top-0 left-1/2 will-change-transform"
      style={{
        height: stage.height,
        originX: 0.5,
        originY: 0,
        scale: fit,
        width: stage.width,
        x: '-50%',
        y,
      }}
    >
      <div
        aria-hidden
        className="absolute rotate-[21deg] rounded-full bg-primary-a30 blur-8xl"
        style={{ height: 460, left: -200, top: 640, width: 1840 }}
      />
      {items.map((item, index) => (
        <DropBadge
          endScale={endScale}
          index={index}
          item={item}
          key={item.id}
          progress={progress}
          spread={spread}
          stageWidth={stage.width}
          time={time}
        />
      ))}
      <GlassFolder items={items} progress={progress} x={folder.x} y={folder.y} />
    </motion.div>
  );
}

/**
 * Pinned scroll stage where badges drop into a glass folder (catalog name: scroll-folder-drop). While the stage is
 * pinned, each badge sets off one after the other, leaves downward, curves in from above the folder, turns to its
 * resting angle and shrinks as it slips behind the folder's front panel, which dips on every landing. The camera
 * follows the drop down the stage until the folder is centred and `children` (title and copy) have risen under it.
 * Scroll progress is eased. Waiting badges bob gently, only while on screen. Under reduced motion nothing is pinned:
 * the badges rest at their starting places above the folder and `children` follow in the flow.
 */
export function ScrollFolderDrop({
  camera = DEFAULT_CAMERA,
  children,
  className,
  folder = DEFAULT_FOLDER,
  headingTop = 1500,
  items,
  scrollScreens = 2,
  stage = DEFAULT_STAGE,
}: ScrollFolderDropProps) {
  const reduced = useReducedMotion();
  const pinned = !reduced;
  const trackRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<HTMLDivElement>(null);
  const { fit, spread, viewHeight } = useFit(viewRef, stage, pinned);
  const time = useBobClock(trackRef, pinned);
  const { scrollYProgress } = useScroll({ offset: ['start start', 'end end'], target: trackRef });
  const eased = useSpring(scrollYProgress, { damping: 24, restDelta: 0.0005, stiffness: 140 });
  const still = useMotionValue(0);

  const progress = pinned ? eased : still;
  const cameraY = useTransform(progress, (value) =>
    pinned ? camera.start + (camera.end - camera.start) * averageDrop(value, items) : 0,
  );
  const stageY = useTransform([cameraY, fit, viewHeight], ([c, f, h]: number[]) =>
    pinned ? (h ?? 0) / 2 - (c ?? 0) * (f ?? 1) : 0,
  );
  const headingY = useTransform(
    [cameraY, fit, viewHeight],
    ([c, f, h]: number[]) => (h ?? 0) / 2 + (headingTop - (c ?? 0)) * (f ?? 1),
  );
  const endScale = REST_SIZE / START_SIZE;

  if (!pinned) {
    return (
      <div className={cn('relative isolate bg-linear-to-b from-black to-primary-950', className)}>
        <div
          className="relative mx-auto w-full max-w-360 overflow-hidden"
          ref={viewRef}
          style={{ aspectRatio: `${stage.width} / ${STATIC_HEIGHT}` }}
        >
          <DropStage
            camera={camera}
            endScale={endScale}
            fit={fit}
            folder={folder}
            items={items}
            progress={progress}
            spread={spread}
            stage={stage}
            time={time}
            y={stageY}
          />
        </div>
        <div className="relative px-6 pt-10 pb-6 text-center">{children}</div>
      </div>
    );
  }

  return (
    <div
      className={cn('relative', className)}
      ref={trackRef}
      style={{ height: `${(scrollScreens + 1) * 100}svh` }}
    >
      <div
        className="sticky top-0 isolate h-svh overflow-hidden bg-linear-to-b from-black to-primary-950 to-85%"
        ref={viewRef}
      >
        <DropStage
          camera={camera}
          endScale={endScale}
          fit={fit}
          folder={folder}
          items={items}
          progress={progress}
          spread={spread}
          stage={stage}
          time={time}
          y={stageY}
        />
        <motion.div
          className="absolute inset-x-0 top-0 z-5 px-6 text-center"
          style={{ y: headingY }}
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
}
