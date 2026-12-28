import type { ButtonDsSize, ButtonSiteVariant } from './types';

const siteShared = 'rounded-lg font-display uppercase tracking-tight';

const siteDisabledClass = [
  'disabled:hover:[--_ov:transparent] aria-disabled:hover:[--_ov:transparent]',
  'disabled:hover:[--_ovt:transparent] aria-disabled:hover:[--_ovt:transparent]',
  'disabled:hover:[--_ovb:transparent] aria-disabled:hover:[--_ovb:transparent]',
  'disabled:hover:[--_sh:none] aria-disabled:hover:[--_sh:none]',
  'disabled:hover:[transform:none] aria-disabled:hover:[transform:none]',
  'disabled:backdrop-blur-none aria-disabled:backdrop-blur-none',
].join(' ');

/**
 * Focus is a solid dark fill with a white label and no stroke or ring. Primary goes deeper violet, every other
 * variant goes near-black. `--_sh` and the base focus ring are cleared so only the fill changes.
 */
const focusClear = [
  'focus-visible:[--_fg:var(--color-white)] focus-visible:[--_bd:transparent] focus-visible:[--_ov:transparent]',
  'focus-visible:[--_ovt:transparent] focus-visible:[--_ovb:transparent]',
  'focus-visible:[--_sh:none] focus-visible:[box-shadow:none]',
  'data-[force=focus]:[--_fg:var(--color-white)] data-[force=focus]:[--_bd:transparent] data-[force=focus]:[--_ov:transparent]',
  'data-[force=focus]:[--_ovt:transparent] data-[force=focus]:[--_ovb:transparent]',
  'data-[force=focus]:[--_sh:none] data-[force=focus]:[box-shadow:none]',
].join(' ');

const focusDark = [
  'focus-visible:[--_bg:var(--color-neutral-1950)] data-[force=focus]:[--_bg:var(--color-neutral-1950)]',
  focusClear,
].join(' ');
const focusPrimary = [
  'focus-visible:[--_bg:var(--color-primary-focus)] data-[force=focus]:[--_bg:var(--color-primary-focus)]',
  focusClear,
].join(' ');

/**
 * Hover lays a light gradient (14% to 6% white) over the fill, top to bottom. The two stops are registered colour
 * properties (`--_ovt`, `--_ovb` in motion-fx.css) so the fill fades in instead of snapping.
 */
const gradientOverlay = '[background-image:linear-gradient(180deg,var(--_ovt),var(--_ovb))]';
const gradientTransition = String.raw`[transition:background-color_var(--duration-slow)_var(--ease-standard),--\_ovt_var(--duration-slow)_var(--ease-standard),--\_ovb_var(--duration-slow)_var(--ease-standard)]`;
const lightHover = [
  'hover:[--_ovt:var(--color-white-a14)] hover:[--_ovb:var(--color-white-a05)]',
  'data-[force=hover]:[--_ovt:var(--color-white-a14)] data-[force=hover]:[--_ovb:var(--color-white-a05)]',
].join(' ');
const darkPressed = [
  'active:[--_ovt:var(--color-black-a14)] active:[--_ovb:var(--color-black-a14)]',
  'data-[force=active]:[--_ovt:var(--color-black-a14)] data-[force=active]:[--_ovb:var(--color-black-a14)]',
].join(' ');

/**
 * Marketing-site buttons. Same custom-property cascade as the DS variants (`--_bg`, `--_fg`, `--_bd`,
 * `--_sh`, `--_ov`), so hover, pressed and `data-force` specimens work the same way. Primary, glass (the
 * Dark button), outline (Light) and soft (On light) follow the designed default, hover and focus; pressed
 * and disabled are derived from DS state tokens.
 */
export const siteVariantClass: Record<ButtonSiteVariant, string> = {
  'site-primary': [
    siteShared,
    'isolate backdrop-blur-lg',
    '[--_bg:var(--color-primary)] [--_fg:var(--fg-on-primary)] [--_bd:transparent] [--_sh:none]',
    gradientOverlay,
    gradientTransition,
    lightHover,
    'active:[--_bg:var(--color-primary-pressed)] active:[--_ovt:transparent] active:[--_ovb:transparent] active:[--_sh:none]',
    'data-[force=active]:[--_bg:var(--color-primary-pressed)] data-[force=active]:[--_ovt:transparent] data-[force=active]:[--_ovb:transparent] data-[force=active]:[--_sh:none]',
    focusPrimary,
    siteDisabledClass,
  ].join(' '),
  'site-glass': [
    siteShared,
    'backdrop-blur-sm',
    '[--_bg:var(--color-white-a14)] [--_fg:var(--fg-on-primary)] [--_bd:transparent] [--_sh:none]',
    gradientOverlay,
    gradientTransition,
    lightHover,
    darkPressed,
    focusDark,
    siteDisabledClass,
  ].join(' '),
  'site-white': [
    siteShared,
    '[--_bg:var(--color-white)] [--_fg:var(--color-neutral-2200)] [--_bd:transparent] [--_sh:none]',
    'hover:[--_ov:var(--color-primary-a08)] active:[--_ov:var(--color-primary-a16)]',
    'data-[force=hover]:[--_ov:var(--color-primary-a08)] data-[force=active]:[--_ov:var(--color-primary-a16)]',
    focusDark,
    siteDisabledClass,
  ].join(' '),
  'site-outline': [
    siteShared,
    'backdrop-blur-sm',
    '[--_bg:var(--color-black-a14)] [--_fg:var(--color-white)] [--_bd:var(--color-neutral-300)] [--_sh:none]',
    gradientOverlay,
    gradientTransition,
    lightHover,
    darkPressed,
    focusDark,
    siteDisabledClass,
  ].join(' '),
  'site-soft': [
    siteShared,
    'backdrop-blur-sm',
    '[--_bg:var(--color-neutral-2200-a04)] [--_fg:var(--color-neutral-2200)] [--_bd:transparent] [--_sh:none]',
    'hover:[--_bg:var(--color-neutral-2200-a10)] active:[--_ov:var(--color-black-a14)]',
    'dark:[--_bg:var(--color-white-a10)] dark:[--_fg:var(--color-white)] dark:hover:[--_bg:var(--color-white-a20)]',
    'data-[force=hover]:[--_bg:var(--color-neutral-2200-a10)] data-[force=active]:[--_ov:var(--color-black-a14)]',
    focusDark,
    siteDisabledClass,
  ].join(' '),
};

/**
 * Site buttons are 40px (`md`) and 52px (`lg`) with 16px corners; type is 14/20 and 16/24 Inter Tight with DM Mono digits. The glass and
 * outline buttons are 52px tall with 16px side padding and a 14px label that grows to 16px on hover (the label
 * box stays 24px tall so the roll distance is one line).
 */
const siteSizes: Record<ButtonDsSize | 'xl', string> = {
  sm: 'rounded-lg [--_h:var(--size-control-md)] [--_px:var(--space-16)] text-body-base',
  md: 'rounded-lg text-body-base',
  lg: 'rounded-lg [--_h:var(--spacing-control-xl)] text-body-lg',
  xl: 'rounded-lg [--_h:var(--spacing-control-xl)] text-body-lg',
};

/** Glass, outline and soft keep 16px side padding at the large size too; only glass and outline grow their label. */
const tallNarrow = 'rounded-lg [--_h:var(--spacing-control-xl)] [--_px:var(--space-16)]';
const tallGrowing = `${tallNarrow} text-body-base leading-6`;
const growsOnHover = new Set<ButtonSiteVariant>(['site-glass', 'site-outline']);
const narrowPadding = new Set<ButtonSiteVariant>(['site-glass', 'site-outline', 'site-soft']);

export function siteSizeClass(variant: ButtonSiteVariant, size: ButtonDsSize | 'xl') {
  const tall = size === 'lg' || size === 'xl';
  if (tall && growsOnHover.has(variant)) return tallGrowing;
  if (tall && narrowPadding.has(variant)) return `${tallNarrow} text-body-lg`;
  return siteSizes[size];
}

/** True when the label starts at 14px and grows to 16px while it rolls. */
export function labelGrows(variant: string, size: ButtonDsSize | 'xl') {
  return growsOnHover.has(variant as ButtonSiteVariant) && (size === 'lg' || size === 'xl');
}

export function isSiteVariant(variant: string): variant is ButtonSiteVariant {
  return variant in siteVariantClass;
}
