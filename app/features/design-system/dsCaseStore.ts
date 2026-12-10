import { useSyncExternalStore } from 'react';

/**
 * Visual-diff isolation. `/design-system?ds-case=Button-primary-md` renders only that case, on a bare
 * stage, so the harness (`.claude/skills/saas-ds-port`) can screenshot it against the DS reference.
 * The harness switches case without a reload through `window.__dsSetCase(id)`.
 */
type Listener = () => void;

const listeners = new Set<Listener>();
let current: string | null = null;

function readInitial(): string | null {
  if (typeof window === 'undefined') return null;
  return new URLSearchParams(window.location.search).get('ds-case');
}

let initialised = false;
function init() {
  if (initialised || typeof window === 'undefined') return;
  initialised = true;
  current = readInitial();
  (window as unknown as { __dsSetCase: (id: string | null) => void }).__dsSetCase = (id) => {
    current = id;
    listeners.forEach((listener) => listener());
  };
}

function subscribe(listener: Listener) {
  init();
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot() {
  init();
  return current;
}

export function useIsolatedCase(): string | null {
  return useSyncExternalStore(subscribe, getSnapshot, () => null);
}
