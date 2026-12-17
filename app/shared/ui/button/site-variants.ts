import type { ButtonDsSize, ButtonSiteVariant } from './types';

const siteShared = 'rounded-sm font-label uppercase';

const siteDisabledClass = [
  'disabled:hover:[--_ov:transparent] aria-disabled:hover:[--_ov:transparent]',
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
  'focus-visible:[--_sh:none] focus-visible:[box-shadow:none]',
  'data-[force=focus]:[--_fg:var(--color-white)] data-[force=focus]:[--_bd:transparent] data-[force=focus]:[--_ov:transparent]',
  'data-[force=focus]:[--_sh:none] data-[force=focus]:[box-shadow:none]',
].join(' ');

const focusDark = [
  'focus-visible:[--_bg:var(--color-neutral-1900)] data-[force=focus]:[--_bg:var(--color-neutral-1900)]',
  focusClear,
].join(' ');
const focusPrimary = [
  'focus-visible:[--_bg:var(--color-primary-focus)] data-[force=focus]:[--_bg:var(--color-primary-focus)]',
  focusClear,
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
    'isolate backdrop-blur-3xl',
    '[--_bg:var(--color-primary)] [--_fg:var(--fg-on-primary)] [--_bd:transparent] [--_sh:none]',
    '[transition:background-color_var(--duration-slow)_var(--ease-standard),box-shadow_var(--duration-base)_var(--ease-standard),transform_var(--duration-slow)_var(--ease-standard)]',
    'hover:[--_bg:var(--color-primary-hover)] hover:[--_ov:transparent] hover:[transform:translateY(calc(var(--border-width)*-1))]',
    'data-[force=hover]:[--_bg:var(--color-primary-hover)] data-[force=hover]:[--_ov:transparent] data-[force=hover]:[transform:translateY(calc(var(--border-width)*-1))]',
    'active:[--_bg:var(--color-primary-pressed)] active:[--_ov:transparent] active:[--_sh:none] active:[transform:none]',
    'data-[force=active]:[--_bg:var(--color-primary-pressed)] data-[force=active]:[--_ov:transparent] data-[force=active]:[--_sh:none] data-[force=active]:[transform:none]',
    focusPrimary,
    siteDisabledClass,
  ].join(' '),
  'site-glass': [
    siteShared,
    'backdrop-blur-md',
    '[--_bg:var(--color-white-a14)] [--_fg:var(--fg-on-primary)] [--_bd:var(--color-neutral-950)] [--_sh:none]',
    'hover:[--_ov:var(--color-white-a10)] active:[--_ov:var(--color-black-a16)]',
    'data-[force=hover]:[--_ov:var(--color-white-a10)] data-[force=active]:[--_ov:var(--color-black-a16)]',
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
    '[--_bg:var(--color-black-a16)] [--_fg:var(--color-white)] [--_bd:var(--color-white)] [--_sh:none]',
    'hover:[--_ov:var(--color-white-a10)] active:[--_ov:var(--color-black-a16)]',
    'data-[force=hover]:[--_ov:var(--color-white-a10)] data-[force=active]:[--_ov:var(--color-black-a16)]',
    focusDark,
    siteDisabledClass,
  ].join(' '),
  'site-soft': [
    siteShared,
    '[--_bg:var(--color-black-a03)] [--_fg:var(--color-neutral-2200)] [--_bd:transparent] [--_sh:none]',
    'hover:[--_ov:var(--color-black-a07)] active:[--_ov:var(--color-black-a16)]',
    'data-[force=hover]:[--_ov:var(--color-black-a07)] data-[force=active]:[--_ov:var(--color-black-a16)]',
    focusDark,
    siteDisabledClass,
  ].join(' '),
};

/** Site buttons are 40px (`md`) and 52px (`lg`); type is 14/20 and 16/24 DM Mono. */
export const siteSizeClass: Record<ButtonDsSize | 'xl', string> = {
  sm: 'text-body-base',
  md: 'text-body-base',
  lg: '[--_h:var(--spacing-control-xl)] text-body-lg',
  xl: '[--_h:var(--spacing-control-xl)] text-body-lg',
};

export function isSiteVariant(variant: string): variant is ButtonSiteVariant {
  return variant in siteVariantClass;
}
