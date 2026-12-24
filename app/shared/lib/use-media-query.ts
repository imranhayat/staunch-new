import { useSyncExternalStore } from 'react';

type Subscribe = (onChange: () => void) => () => void;

const subscribers = new Map<string, Subscribe>();

/** One stable `subscribe` per query, so React does not drop and re-add the listener on every render. */
function subscriberFor(query: string): Subscribe {
  let subscribe = subscribers.get(query);

  if (!subscribe) {
    subscribe = (onChange) => {
      const media = window.matchMedia(query);
      media.addEventListener('change', onChange);

      return () => media.removeEventListener('change', onChange);
    };
    subscribers.set(query, subscribe);
  }

  return subscribe;
}

/** True while the media query matches. The server render and first paint report false. */
export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    subscriberFor(query),
    () => window.matchMedia(query).matches,
    () => false,
  );
}
