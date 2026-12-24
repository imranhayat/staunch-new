import { useMediaQuery } from '@/shared/lib/use-media-query';

/** True when the user asks for reduced motion. Server render and first paint report false. */
export function useReducedMotion() {
  return useMediaQuery('(prefers-reduced-motion: reduce)');
}
