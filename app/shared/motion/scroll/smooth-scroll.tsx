import 'lenis/dist/lenis.css';

import Lenis from 'lenis';
import { type ReactNode, useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate, useNavigationType } from 'react-router';

import { useReducedMotion } from '@/shared/ui/motion';

import {
  findHashTarget,
  HASH_SCROLL_DURATION,
  resolveHashLink,
  scrollToHashTarget,
} from './hash-navigation';
import { LenisContext } from './lenis-context';

export interface SmoothScrollProps {
  children: ReactNode;
  /** Turn smooth scrolling off (nav links still scroll natively). */
  disabled?: boolean;
  /** Lenis wheel inertia duration in seconds. */
  duration?: number;
  /** Seconds a hash link (`#section`) takes to scroll to its target. */
  hashScrollDuration?: number;
  /** Jump to the top after a route change (skipped for back and forward, where ScrollRestoration restores). */
  scrollToTopOnNavigate?: boolean;
}

/**
 * Lenis already ships `html.lenis` rules that fix the page height, but this version of lenis.css does
 * not switch off CSS `scroll-behavior`. The app sets `html { scroll-behavior: smooth }` (app.css, only
 * when reduced motion is not requested), so while Lenis runs we force `auto`. Lenis itself scrolls with
 * `behavior: 'instant'`, so this only stops native smoothing from stacking on top of its easing. The
 * rule is rendered only while Lenis is active, so the native smooth scroll returns when it is off.
 */
const LENIS_ACTIVE_CSS = 'html.lenis, html.lenis body { scroll-behavior: auto !important; }';

/**
 * Lenis smooth scrolling with eased hash-link navigation (catalog name: `smooth-scroll`).
 * Off under reduced motion. Not mounted anywhere by default: wrap the app (or a layout) in it to opt in.
 * Uses its own requestAnimationFrame loop and starts after load and idle so it never delays first paint.
 */
export function SmoothScroll({
  children,
  disabled = false,
  duration = 1,
  hashScrollDuration = HASH_SCROLL_DURATION,
  scrollToTopOnNavigate = true,
}: SmoothScrollProps) {
  const reducedMotion = useReducedMotion();
  const { pathname } = useLocation();
  const navigationType = useNavigationType();
  const navigate = useNavigate();
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const isFirstPath = useRef(true);
  const latest = useRef({ navigate, navigationType, scrollToTopOnNavigate });
  const enabled = !disabled && !reducedMotion;

  useEffect(() => {
    latest.current = { navigate, navigationType, scrollToTopOnNavigate };
  });

  useEffect(() => {
    if (!enabled) {
      return;
    }

    let cancelled = false;
    let frameId = 0;
    let idleId: number | undefined;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    let instance: Lenis | null = null;

    const onDocumentClick = (event: MouseEvent) => {
      const modified = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;

      if (event.defaultPrevented || event.button !== 0 || modified) {
        return;
      }

      const anchor = event.target instanceof Element ? event.target.closest('a[href]') : null;
      const link = anchor instanceof HTMLAnchorElement ? resolveHashLink(anchor) : null;

      if (!link || link.path !== window.location.pathname) {
        return;
      }

      const target = findHashTarget(link.hash);

      if (!target) {
        return;
      }

      event.preventDefault();

      if (window.location.hash !== link.hash) {
        // Goes through the router so location and history stay in sync; we do the scrolling.
        void latest.current.navigate(`${link.path}${link.hash}`, { preventScrollReset: true });
      }

      scrollToHashTarget(lenisRef.current, target, { duration: hashScrollDuration });
    };

    const startLenis = () => {
      if (cancelled) {
        return;
      }

      instance = new Lenis({ duration, smoothWheel: true });
      lenisRef.current = instance;
      setLenis(instance);

      const onFrame = (time: number) => {
        instance?.raf(time);
        frameId = requestAnimationFrame(onFrame);
      };

      frameId = requestAnimationFrame(onFrame);
    };

    const scheduleStart = () => {
      if (cancelled) {
        return;
      }

      if (typeof window.requestIdleCallback === 'function') {
        idleId = window.requestIdleCallback(startLenis, { timeout: 3000 });
      } else {
        timeoutId = setTimeout(startLenis, 2000);
      }
    };

    // Hash clicks register at once, so nav works before Lenis idle-starts (it falls back to native smooth).
    document.addEventListener('click', onDocumentClick, true);

    // Defer Lenis until after load so the main thread stays free for the first paint.
    if (document.readyState === 'complete') {
      scheduleStart();
    } else {
      window.addEventListener('load', scheduleStart, { once: true });
    }

    return () => {
      cancelled = true;
      window.removeEventListener('load', scheduleStart);

      if (idleId !== undefined && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleId);
      }

      if (timeoutId !== undefined) {
        clearTimeout(timeoutId);
      }

      cancelAnimationFrame(frameId);
      document.removeEventListener('click', onDocumentClick, true);
      instance?.destroy();
      lenisRef.current = null;
      setLenis(null);
    };
  }, [enabled, duration, hashScrollDuration]);

  // Route changes: land on the hash target if there is one, else back to the top.
  useEffect(() => {
    const firstRun = isFirstPath.current;
    isFirstPath.current = false;
    const { hash } = window.location;
    const { navigationType: type, scrollToTopOnNavigate: toTop } = latest.current;

    const run = () => {
      const target = hash ? findHashTarget(hash) : null;

      if (target) {
        scrollToHashTarget(lenisRef.current, target, { immediate: true });

        return;
      }

      // Back and forward are restored by the router's ScrollRestoration.
      if (firstRun || !toTop || type === 'POP') {
        return;
      }

      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    };

    // Two frames: let the new route paint before measuring.
    const id = requestAnimationFrame(() => requestAnimationFrame(run));

    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return (
    <LenisContext value={lenis}>
      {lenis ? <style>{LENIS_ACTIVE_CSS}</style> : null}
      {children}
    </LenisContext>
  );
}
