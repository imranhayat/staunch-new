import { useSyncExternalStore } from 'react';

const QUERIES = ['(pointer: fine)', '(hover: hover)'] as const;

function subscribe(onChange: () => void) {
  const lists = QUERIES.map((query) => window.matchMedia(query));
  lists.forEach((list) => list.addEventListener('change', onChange));

  return () => lists.forEach((list) => list.removeEventListener('change', onChange));
}

/** True on devices with a precise pointer that can hover (mouse, trackpad). Server render reports false. */
export function useFinePointer() {
  return useSyncExternalStore(
    subscribe,
    () => QUERIES.every((query) => window.matchMedia(query).matches),
    () => false,
  );
}
