import { type RefObject, useLayoutEffect, useState } from 'react';

export interface HorizontalMetrics {
  /** How far the track must travel left to show its last item. 0 means everything fits. */
  maxTranslateX: number;
  /** Total section height in vh: one screen of pin plus the scroll runway. */
  sectionHeightVh: number;
  /** Section scroll progress (0 to 1) where the track starts moving. */
  startProgress: number;
  /** Section scroll progress (0 to 1) where the track reaches its end. */
  endProgress: number;
}

export interface HorizontalMetricsOptions {
  /** Vertical scroll in vh spent per 100px of horizontal travel. */
  scrollSpeedVh: number;
  /** Scroll in vh before the track starts moving. */
  startVh: number;
  /** Scroll in vh after the track has stopped, before the section unpins. */
  endVh: number;
}

const FITS: HorizontalMetrics = {
  maxTranslateX: 0,
  sectionHeightVh: 0,
  startProgress: 0,
  endProgress: 1,
};

/** Turns the horizontal distance into a scroll runway and the progress window where the track moves. */
export function getHorizontalMetrics(
  maxTranslateX: number,
  { scrollSpeedVh, startVh, endVh }: HorizontalMetricsOptions,
): HorizontalMetrics {
  // Everything fits: no sticky runway, or a leftover hold leaves a huge empty gap below the section.
  if (maxTranslateX <= 0) {
    return FITS;
  }

  const travelVh = (maxTranslateX / 100) * scrollSpeedVh;
  const runwayVh = startVh + travelVh + endVh;

  return {
    maxTranslateX,
    sectionHeightVh: 100 + runwayVh,
    startProgress: startVh / runwayVh,
    endProgress: (startVh + travelVh) / runwayVh,
  };
}

/** Measures track vs container (ResizeObserver) and returns the scroll metrics. Starts as "fits". */
export function useHorizontalMetrics(
  containerRef: RefObject<HTMLElement | null>,
  trackRef: RefObject<HTMLElement | null>,
  { scrollSpeedVh, startVh, endVh }: HorizontalMetricsOptions,
) {
  const [metrics, setMetrics] = useState<HorizontalMetrics>(FITS);

  useLayoutEffect(() => {
    const container = containerRef.current;
    const track = trackRef.current;

    if (!container || !track) {
      return;
    }

    function measure() {
      if (!container || !track) {
        return;
      }

      const next = getHorizontalMetrics(Math.max(0, track.scrollWidth - container.clientWidth), {
        scrollSpeedVh,
        startVh,
        endVh,
      });

      setMetrics((prev) =>
        prev.maxTranslateX === next.maxTranslateX &&
        prev.sectionHeightVh === next.sectionHeightVh &&
        prev.startProgress === next.startProgress &&
        prev.endProgress === next.endProgress
          ? prev
          : next,
      );
    }

    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(container);
    observer.observe(track);

    return () => observer.disconnect();
  }, [containerRef, trackRef, scrollSpeedVh, startVh, endVh]);

  return metrics;
}
