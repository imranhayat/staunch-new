/** Type and colour of a top-level navbar entry, shared by plain links and group triggers. */
export const NAV_LABEL_CLASS =
  'rounded-xs font-label text-body-base font-medium text-white uppercase outline-none transition-colors duration-base ease-standard hover:text-primary-light focus-visible:[box-shadow:var(--shadow-focus)]';

/** Dark text for a navbar entry on a light bar. Merge after `NAV_LABEL_CLASS`. */
export const NAV_LABEL_ON_LIGHT_CLASS = 'text-neutral-2200 hover:text-primary';

/** Glass surface of a submenu panel, in the navbar and in the footer popover. */
export const NAV_PANEL_SURFACE_CLASS =
  'rounded-2xl border border-white-a10 bg-black/95 p-3 text-white supports-[backdrop-filter]:backdrop-blur-lg';

/** Dark mega panel of the desktop "What we do" menu. */
export const NAV_MEGA_SURFACE_CLASS =
  'w-240 max-w-[calc(100vw-(--spacing(16)))] rounded-3xl border border-white-a10 bg-neutral-2200/98 p-2.5 text-white shadow-float supports-[backdrop-filter]:backdrop-blur-lg';

/** Light card of the desktop "Expertise" menu. */
export const NAV_SHEET_SURFACE_CLASS =
  'w-275 max-w-[calc(100vw-(--spacing(16)))] rounded-3xl bg-white text-neutral-1900 shadow-float dark:border dark:border-white-a10 dark:bg-neutral-2200/98 dark:text-white';

/** Two columns when a group has more than four links, one otherwise. */
export function navPanelWidth(group: { links: readonly unknown[] }) {
  return group.links.length > 4
    ? 'w-145 max-w-[calc(100vw-(--spacing(8)))]'
    : 'w-75 max-w-[calc(100vw-(--spacing(8)))]';
}
