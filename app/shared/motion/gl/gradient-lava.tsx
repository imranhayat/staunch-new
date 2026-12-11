import { useEffect, useMemo, useRef, useState } from 'react';

import { cn } from '@/shared/lib/utils';
import { useReducedMotion } from '@/shared/ui/motion';

import { GradientLavaRenderer } from './gradient-lava-renderer';
import {
  buildGradientLavaUniforms,
  type GradientLavaColor,
  gradientLavaFallbackImage,
  type GradientLavaLook,
  type GradientLavaShape,
} from './gradient-lava-uniforms';
import { useViewportGate } from './use-viewport-gate';

export type GradientLavaProps = {
  color1: GradientLavaColor;
  color2: GradientLavaColor;
  color3: GradientLavaColor;
  scale?: number;
  /** Degrees. */
  rotation?: number;
  /** 0 to 100. */
  proportion?: number;
  /** 0 to 100. */
  softness?: number;
  distortion?: number;
  swirl?: number;
  swirlIterations?: number;
  shape?: GradientLavaShape;
  shapeSize?: number;
  /** Animation speed multiplier. 0 renders one static frame. Forced to 0 under reduced motion. */
  speed?: number;
  /** Offset on the animation clock, so two canvases can differ. */
  seed?: number;
  /** When false the frame loop pauses and the last frame stays. Default true. */
  active?: boolean;
  /** Upper bound for devicePixelRatio (the buffer size). Default 1: the effect is soft anyway. */
  maxPixelRatio?: number;
  className?: string;
};

/**
 * WebGL animated gradient canvas (colour blobs with distortion and swirl). Catalog name: gradient-lava.
 * Pauses off-screen and in hidden tabs, freezes under reduced motion, and falls back to a CSS gradient.
 */
export function GradientLava({
  color1,
  color2,
  color3,
  scale = 1,
  rotation = 0,
  proportion = 100,
  softness = 100,
  distortion = 0,
  swirl = 0,
  swirlIterations = 10,
  shape = 'checks',
  shapeSize = 10,
  speed = 0,
  seed = 0,
  active = true,
  maxPixelRatio = 1,
  className,
}: GradientLavaProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rendererRef = useRef<GradientLavaRenderer | null>(null);
  const [failed, setFailed] = useState(false);
  const reducedMotion = useReducedMotion();
  const { isVisible } = useViewportGate(canvasRef, '0px', !failed);

  const look = useMemo<GradientLavaLook>(
    () => ({
      color1,
      color2,
      color3,
      scale,
      rotation,
      proportion,
      softness,
      distortion,
      swirl,
      swirlIterations,
      shape,
      shapeSize,
    }),
    [
      color1,
      color2,
      color3,
      scale,
      rotation,
      proportion,
      softness,
      distortion,
      swirl,
      swirlIterations,
      shape,
      shapeSize,
    ],
  );
  const effectiveSpeed = reducedMotion ? 0 : speed;
  const running = active && isVisible;

  // Latest values for the one-time renderer setup below (it must not re-run on every prop change).
  const latest = useRef({ look, effectiveSpeed, seed, running });
  useEffect(() => {
    latest.current = { look, effectiveSpeed, seed, running };
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const initial = latest.current;
    try {
      const renderer = new GradientLavaRenderer(canvas, {
        uniforms: buildGradientLavaUniforms(canvas, initial.look),
        speed: initial.effectiveSpeed,
        seed: initial.seed,
        maxPixelRatio,
      });
      renderer.setPaused(!initial.running);
      rendererRef.current = renderer;
    } catch {
      // WebGL2 unavailable or the shader failed. Only knowable in the browser, after mount, so
      // switching to the CSS gradient has to happen from here.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFailed(true);
    }
    return () => {
      rendererRef.current?.dispose();
      rendererRef.current = null;
    };
  }, [maxPixelRatio]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) rendererRef.current?.setUniforms(buildGradientLavaUniforms(canvas, look));
  }, [look]);

  useEffect(() => {
    rendererRef.current?.setSpeed(effectiveSpeed);
  }, [effectiveSpeed]);

  useEffect(() => {
    rendererRef.current?.setSeed(seed);
  }, [seed]);

  useEffect(() => {
    rendererRef.current?.setPaused(!running);
  }, [running]);

  if (failed) {
    return (
      <div
        aria-hidden="true"
        className={cn('block h-full w-full', className)}
        style={{ backgroundImage: gradientLavaFallbackImage(look) }}
      />
    );
  }

  return (
    <canvas ref={canvasRef} aria-hidden="true" className={cn('block h-full w-full', className)} />
  );
}
