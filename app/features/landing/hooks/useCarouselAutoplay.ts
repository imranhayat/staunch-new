import { useEffect } from 'react';

import type { CarouselApi } from '@/shared/ui/carousel';

const DEFAULT_DELAY_MS = 5000;

interface PauseState {
  focus: boolean;
  hidden: boolean;
  hover: boolean;
  offscreen: boolean;
  reducedMotion: boolean;
}

/**
 * Advances an Embla carousel one slide every `delay` ms and rewinds to the first slide at the end.
 * Pauses while the pointer or focus is inside the carousel (arrows included), while the tab is
 * hidden, while the carousel is off-screen, and for people who prefer reduced motion.
 */
export function useCarouselAutoplay(api: CarouselApi, delay = DEFAULT_DELAY_MS) {
  useEffect(() => {
    if (!api) {
      return;
    }

    const root = api.containerNode().closest<HTMLElement>('[data-slot="carousel"]');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pause: PauseState = {
      focus: false,
      hidden: document.hidden,
      hover: false,
      offscreen: false,
      reducedMotion: motion.matches,
    };
    let timer = 0;

    function stop() {
      window.clearTimeout(timer);
      timer = 0;
    }

    function advance() {
      if (api?.canScrollNext()) {
        api.scrollNext();
      } else {
        api?.scrollTo(0);
      }
    }

    function schedule() {
      stop();
      if (Object.values(pause).some(Boolean)) {
        return;
      }
      timer = window.setTimeout(advance, delay);
    }

    function set(key: keyof PauseState, value: boolean) {
      pause[key] = value;
      schedule();
    }

    const onEnter = (event: PointerEvent) => {
      if (event.pointerType === 'mouse') {
        set('hover', true);
      }
    };
    const onLeave = () => set('hover', false);
    const onFocusIn = () => set('focus', true);
    const onFocusOut = (event: FocusEvent) => {
      if (!root?.contains(event.relatedTarget as Node | null)) {
        set('focus', false);
      }
    };
    const onVisibility = () => set('hidden', document.hidden);
    const onMotion = (event: MediaQueryListEvent) => set('reducedMotion', event.matches);
    const observer = new IntersectionObserver(
      ([entry]) => set('offscreen', !entry?.isIntersecting),
      { threshold: 0.2 },
    );

    root?.addEventListener('pointerenter', onEnter);
    root?.addEventListener('pointerleave', onLeave);
    root?.addEventListener('focusin', onFocusIn);
    root?.addEventListener('focusout', onFocusOut);
    document.addEventListener('visibilitychange', onVisibility);
    motion.addEventListener('change', onMotion);
    if (root) {
      observer.observe(root);
    }
    api.on('select', schedule);
    api.on('pointerDown', stop);
    api.on('pointerUp', schedule);
    api.on('reInit', schedule);
    schedule();

    return () => {
      stop();
      observer.disconnect();
      root?.removeEventListener('pointerenter', onEnter);
      root?.removeEventListener('pointerleave', onLeave);
      root?.removeEventListener('focusin', onFocusIn);
      root?.removeEventListener('focusout', onFocusOut);
      document.removeEventListener('visibilitychange', onVisibility);
      motion.removeEventListener('change', onMotion);
      api.off('select', schedule);
      api.off('pointerDown', stop);
      api.off('pointerUp', schedule);
      api.off('reInit', schedule);
    };
  }, [api, delay]);
}
