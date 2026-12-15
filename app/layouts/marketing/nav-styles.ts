/** Type and colour of a top-level navbar entry, shared by plain links and group triggers. */
export const NAV_LABEL_CLASS =
  'rounded-xs font-site-mono text-site-label-sm font-medium text-fg-inverse uppercase outline-none transition-colors duration-base ease-standard hover:text-site-brand-lighter focus-visible:[box-shadow:var(--shadow-focus)]';

/** Dark text for a navbar entry on a light bar. Merge after `NAV_LABEL_CLASS`. */
export const NAV_LABEL_ON_LIGHT_CLASS = 'text-site-text-dark hover:text-site-brand';

/** Glass surface of a submenu panel, in the navbar and in the footer popover. */
export const NAV_PANEL_SURFACE_CLASS =
  'rounded-2xl border border-site-glass-stroke bg-site-bg-dark/95 p-3 text-fg-inverse supports-[backdrop-filter]:backdrop-blur-site-md';

/** Two columns when a group has more than four links, one otherwise. */
export function navPanelWidth(group: { links: readonly unknown[] }) {
  return group.links.length > 4
    ? 'w-[580px] max-w-[calc(100vw-2rem)]'
    : 'w-[300px] max-w-[calc(100vw-2rem)]';
}
