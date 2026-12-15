import type { TabCountVariant } from './types';

/** Count pill inside a tab (`.badge` plus the tab overrides). */
const countBaseClass =
  'inline-flex h-5 items-center gap-1 rounded-full font-body font-medium whitespace-nowrap';

// Underline counts are 11px with a translucent fill: the accent at 12% when selected, the ink at 6% otherwise.
export const tabCountClass: Record<TabCountVariant, string> = {
  pill: `${countBaseClass} bg-bg-muted px-2 text-body-sm text-fg-default group-data-selected/tab:bg-bg-on-primary-subtle group-data-selected/tab:text-fg-on-primary`,
  underline: `${countBaseClass} min-w-5 justify-center px-1.5 text-body-sm text-fg-tertiary bg-[color-mix(in_oklab,var(--fg-default)_6%,transparent)] group-data-selected/tab:bg-[color-mix(in_oklab,var(--fg-accent)_12%,transparent)] group-data-selected/tab:text-fg-accent`,
};
