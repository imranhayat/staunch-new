/** Type and colour of a top-level navbar entry, shared by plain links and group triggers. */
export const NAV_LABEL_CLASS =
  'rounded-xs font-label text-body-base font-medium text-fg-inverse uppercase outline-none transition-colors duration-base ease-standard hover:text-primary-light focus-visible:[box-shadow:var(--shadow-focus)]';

/** Dark text for a navbar entry on a light bar. Merge after `NAV_LABEL_CLASS`. */
export const NAV_LABEL_ON_LIGHT_CLASS = 'text-neutral-2200 hover:text-primary';

/** Glass surface of a submenu panel, in the navbar and in the footer popover. */
export const NAV_PANEL_SURFACE_CLASS =
  'rounded-2xl border border-white-a10 bg-black/95 p-3 text-fg-inverse supports-[backdrop-filter]:backdrop-blur-lg';

/** Two columns when a group has more than four links, one otherwise. */
export function navPanelWidth(group: { links: readonly unknown[] }) {
  return group.links.length > 4
    ? 'w-145 max-w-[calc(100vw-2rem)]'
    : 'w-75 max-w-[calc(100vw-2rem)]';
}
