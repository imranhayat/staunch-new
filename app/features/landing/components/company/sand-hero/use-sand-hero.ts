import { type RefObject, useEffect, useRef } from 'react';

import { createFrameLoop, type FrameLoop, useViewportGate } from '@/shared/motion/gl';
import { useReducedMotion } from '@/shared/ui/motion';

import { createFlagRenderer, type FlagRenderer } from './flag-renderer';
import { createSandRenderer, type SandRenderer } from './sand-renderer';

const MAX_PIXEL_RATIO = 2;
/** The moment of the wave cycle shown when nothing is allowed to move. */
const STILL_SECONDS = 3;
const SAND_HEIGHT = 1440;
const SAND_FALL = 990;

type SandHeroRefs = {
  root: RefObject<HTMLElement | null>;
  sand: RefObject<HTMLCanvasElement | null>;
  flag: RefObject<HTMLCanvasElement | null>;
};

/**
 * Runs the sand and flag canvases. They start when the hero is near the viewport, pause when it
 * scrolls away or the tab is hidden, and under reduced motion draw one still frame.
 */
export function useSandHero({ flag, root, sand }: SandHeroRefs, logoSrc: string) {
  const reducedMotion = useReducedMotion();
  const { hasBeenVisible, isVisible } = useViewportGate(root, '200px 0px');
  const loopRef = useRef<FrameLoop | null>(null);

  useEffect(() => {
    const sandCanvas = sand.current;
    const flagCanvas = flag.current;
    if (!hasBeenVisible || !sandCanvas || !flagCanvas) return;

    let sandRenderer: SandRenderer | null = null;
    let flagRenderer: FlagRenderer | null = null;
    try {
      sandRenderer = createSandRenderer(sandCanvas, {
        fall: SAND_FALL,
        height: SAND_HEIGHT,
        maxPixelRatio: MAX_PIXEL_RATIO,
      });
    } catch {
      sandRenderer = null;
    }
    if (!sandRenderer) return;

    let seconds = STILL_SECONDS;
    const drawAll = () => {
      sandRenderer?.draw(seconds);
      flagRenderer?.draw(seconds);
    };
    flagRenderer = createFlagRenderer(flagCanvas, {
      logoSrc,
      maxPixelRatio: MAX_PIXEL_RATIO,
      onReady: () => {
        if (reducedMotion) drawAll();
      },
    });
    drawAll();

    const resizeObserver = new ResizeObserver(() => {
      if (reducedMotion) drawAll();
    });
    resizeObserver.observe(sandCanvas);

    if (!reducedMotion) {
      const loop = createFrameLoop((now) => {
        seconds = now / 1000;
        drawAll();
      });
      loopRef.current = loop;
      loop.setRunning(true);
    }

    return () => {
      resizeObserver.disconnect();
      loopRef.current?.dispose();
      loopRef.current = null;
      flagRenderer?.dispose();
      sandRenderer?.dispose();
    };
  }, [flag, hasBeenVisible, logoSrc, reducedMotion, sand]);

  useEffect(() => {
    loopRef.current?.setPaused(!isVisible);
  }, [isVisible, hasBeenVisible, reducedMotion]);
}
