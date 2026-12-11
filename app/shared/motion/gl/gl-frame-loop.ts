/**
 * A requestAnimationFrame loop with three independent gates: the owner wants it running,
 * the viewport allows it (not paused), and the tab is visible. It runs only when all three hold.
 */
export type FrameLoop = {
  /** Whether the owner wants frames at all (false for a static render). */
  setRunning: (running: boolean) => void;
  /** Viewport gate: pause while off-screen. */
  setPaused: (paused: boolean) => void;
  dispose: () => void;
};

export function createFrameLoop(onFrame: (now: number, deltaMs: number) => void): FrameLoop {
  let rafId: number | null = null;
  let lastTime = 0;
  let running = false;
  let paused = false;
  let disposed = false;

  const canRun = () => running && !paused && !disposed && document.visibilityState === 'visible';

  const frame = (now: number) => {
    rafId = null;
    if (!canRun()) return;
    const delta = now - lastTime;
    lastTime = now;
    onFrame(now, delta);
    if (canRun()) rafId = requestAnimationFrame(frame);
  };

  const sync = () => {
    if (canRun()) {
      if (rafId === null) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(frame);
      }
    } else if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  };

  document.addEventListener('visibilitychange', sync);

  return {
    setRunning(next) {
      running = next;
      sync();
    },
    setPaused(next) {
      paused = next;
      sync();
    },
    dispose() {
      disposed = true;
      document.removeEventListener('visibilitychange', sync);
      sync();
    },
  };
}
