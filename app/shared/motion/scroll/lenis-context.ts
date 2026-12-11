import type Lenis from 'lenis';
import { createContext, useContext } from 'react';

export const LenisContext = createContext<Lenis | null>(null);

/** The running Lenis instance, or null before it starts, under reduced motion, or outside `SmoothScroll`. */
export function useLenis() {
  return useContext(LenisContext);
}
