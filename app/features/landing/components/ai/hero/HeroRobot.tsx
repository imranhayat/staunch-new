import { useEffect, useRef, useState } from 'react';

import { cn } from '@/shared/lib/utils';

/**
 * The 3D robot. three.js loads in its own chunk after hydration, so the page text paints first; until the scene
 * is ready (or when WebGL is missing) the area stays empty and the hero glow behind it shows on its own.
 */
export function HeroRobot({ className }: { className?: string }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;

    if (!stage) {
      return;
    }
    let cancelled = false;
    let dispose: (() => void) | undefined;

    import('./robot/robot-scene')
      .then(({ createRobotScene }) => {
        if (cancelled) {
          return;
        }
        dispose = createRobotScene(stage).dispose;
        setReady(true);
      })
      .catch(() => undefined);

    return () => {
      cancelled = true;
      dispose?.();
      setReady(false);
    };
  }, []);

  return (
    <div
      aria-hidden
      className={cn(
        'pointer-events-none overflow-hidden [&>canvas]:opacity-0 [&>canvas]:transition-opacity [&>canvas]:duration-700 motion-reduce:[&>canvas]:transition-none',
        ready && '[&>canvas]:opacity-100',
        className,
      )}
      ref={stageRef}
    />
  );
}
