import { useMediaQuery } from './use-media-query';

const MOBILE_BREAKPOINT = 1024;
const MOBILE_QUERY = `(max-width: ${MOBILE_BREAKPOINT - 1}px)`;

/** True below the desktop breakpoint. The server and hydration render assume desktop so both paint the same markup. */
export function useIsMobile(): boolean {
  return useMediaQuery(MOBILE_QUERY);
}
