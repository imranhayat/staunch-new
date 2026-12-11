import { useEffect, useMemo, useRef, useState } from 'react';

import { cn } from '@/shared/lib/utils';
import { useReducedMotion } from '@/shared/ui/motion';

import { LogoGlassRenderer } from './logo-glass-renderer';
import { type LogoGlassTuning, resolveLogoGlassUniforms } from './logo-glass-uniforms';
import { useViewportGate } from './use-viewport-gate';

export type LogoGlassProps = Partial<LogoGlassTuning> & {
  /** Alpha mask of the logo (any PNG or WebP with transparency). */
  maskSrc?: string;
  /** Static render shown while WebGL boots, when it is unsupported, and under reduced motion. */
  fallbackSrc?: string;
  /** Alt text for the logo. Empty (default) marks it decorative. */
  alt?: string;
  /** Upper bound for devicePixelRatio (the buffer size). Default 2. */
  maxPixelRatio?: number;
  /** Start loading this far before the logo enters the viewport. Default '200px 0px'. */
  rootMargin?: string;
  className?: string;
};

/**
 * Liquid-glass WebGL render of a logo mask. Catalog name: logo-glass.
 * Starts only near the viewport, pauses off-screen and in hidden tabs, and shows the static
 * fallback image while booting, when WebGL is unsupported, and under reduced motion.
 */
export function LogoGlass({
  maskSrc = '/images/logo-glass-mask.png',
  fallbackSrc = '/images/logo-glass-fallback.webp',
  alt = '',
  maxPixelRatio = 2,
  rootMargin = '200px 0px',
  className,
  ...tuning
}: LogoGlassProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rendererRef = useRef<LogoGlassRenderer | null>(null);
  const [ready, setReady] = useState(false);
  const reducedMotion = useReducedMotion();
  const { isVisible, hasBeenVisible } = useViewportGate(rootRef, rootMargin, !reducedMotion);
  const enabled = hasBeenVisible && !reducedMotion;

  // A stable object so changing nothing does not re-upload uniforms every render.
  const tuningKey = JSON.stringify(tuning);
  const stableTuning = useMemo(
    () => JSON.parse(tuningKey) as Partial<LogoGlassTuning>,
    [tuningKey],
  );

  // Latest values for the setup effect below (it must only re-run when it is enabled or the mask changes).
  const latest = useRef({ stableTuning, isVisible });
  useEffect(() => {
    latest.current = { stableTuning, isVisible };
  });

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!enabled || !root || !canvas) return;

    let cancelled = false;
    try {
      const renderer = new LogoGlassRenderer(canvas, {
        container: root,
        uniforms: resolveLogoGlassUniforms(root, latest.current.stableTuning),
        maxPixelRatio,
      });
      rendererRef.current = renderer;
      renderer.setPaused(!latest.current.isVisible);
      renderer
        .loadLogo(maskSrc)
        .then(() => {
          if (!cancelled) setReady(true);
        })
        .catch(() => {
          // Unsupported or failed: the static fallback image stays visible.
        });
    } catch {
      // WebGL2 unavailable: the static fallback image stays visible.
    }

    return () => {
      cancelled = true;
      rendererRef.current?.dispose();
      rendererRef.current = null;
      setReady(false);
    };
  }, [enabled, maskSrc, maxPixelRatio]);

  useEffect(() => {
    const root = rootRef.current;
    if (root) rendererRef.current?.setUniforms(resolveLogoGlassUniforms(root, stableTuning));
  }, [stableTuning]);

  useEffect(() => {
    rendererRef.current?.setPaused(!isVisible);
  }, [isVisible]);

  const showCanvas = ready && enabled;

  return (
    <div
      ref={rootRef}
      aria-label={showCanvas && alt ? alt : undefined}
      className={cn('relative overflow-hidden bg-transparent', className)}
      role={showCanvas && alt ? 'img' : undefined}
    >
      {showCanvas ? null : (
        <img
          alt={alt}
          className="absolute inset-0 h-full w-full object-contain"
          draggable={false}
          src={fallbackSrc}
        />
      )}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 block h-full w-full bg-transparent"
        draggable={false}
        style={{ opacity: showCanvas ? 1 : 0 }}
      />
    </div>
  );
}
