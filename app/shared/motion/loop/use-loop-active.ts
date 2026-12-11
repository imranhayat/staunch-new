import { useInView } from 'motion/react';
import { type RefObject, useSyncExternalStore } from 'react';

function subscribe(onChange: () => void) {
  document.addEventListener('visibilitychange', onChange);

  return () => document.removeEventListener('visibilitychange', onChange);
}

/** True while the browser tab is visible. Server render reports true. */
function usePageVisible() {
  return useSyncExternalStore(
    subscribe,
    () => document.visibilityState !== 'hidden',
    () => true,
  );
}

/** True while `ref` is on screen and the tab is visible: the signal loops use to run or pause. */
export function useLoopActive(ref: RefObject<Element | null>) {
  const inView = useInView(ref);
  const pageVisible = usePageVisible();

  return inView && pageVisible;
}
