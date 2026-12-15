import type { ButtonDsSize, ButtonSiteVariant } from './types';

const siteShared = 'rounded-sm font-label uppercase';

const siteDisabledClass = [
  'disabled:hover:[--_ov:transparent] aria-disabled:hover:[--_ov:transparent]',
  'disabled:hover:[--_sh:none] aria-disabled:hover:[--_sh:none]',
  'disabled:hover:[transform:none] aria-disabled:hover:[transform:none]',
  'disabled:backdrop-blur-none aria-disabled:backdrop-blur-none',
].join(' ');

/**
 * Marketing-site buttons. Same custom-property cascade as the DS variants (`--_bg`, `--_fg`, `--_bd`,
 * `--_sh`, `--_ov`), so hover, pressed and `data-force` specimens work the same way. Hover, pressed and
 * disabled for these variants are derived from DS state tokens; the designed state is the default.
 */
export const siteVariantClass: Record<ButtonSiteVariant, string> = {
  'site-primary': [
    siteShared,
    'isolate backdrop-blur-3xl',
    '[--_bg:var(--color-primary)] [--_fg:var(--fg-on-primary)] [--_bd:transparent] [--_sh:none]',
    '[transition:background-color_var(--duration-slow)_var(--ease-standard),box-shadow_var(--duration-base)_var(--ease-standard),transform_var(--duration-slow)_var(--ease-standard)]',
    'hover:[--_ov:transparent] hover:[--_sh:var(--shadow-primary-glow)] hover:[transform:translateY(calc(var(--border-width)*-1))]',
    'data-[force=hover]:[--_ov:transparent] data-[force=hover]:[--_sh:var(--shadow-primary-glow)] data-[force=hover]:[transform:translateY(calc(var(--border-width)*-1))]',
    'active:[--_bg:var(--color-primary-pressed)] active:[--_ov:transparent] active:[--_sh:none] active:[transform:none]',
    'data-[force=active]:[--_bg:var(--color-primary-pressed)] data-[force=active]:[--_ov:transparent] data-[force=active]:[--_sh:none] data-[force=active]:[transform:none]',
    siteDisabledClass,
  ].join(' '),
  'site-glass': [
    siteShared,
    'backdrop-blur-md',
    '[--_bg:var(--color-white-a14)] [--_fg:var(--fg-on-primary)] [--_bd:var(--color-neutral-950)] [--_sh:none]',
    'hover:[--_ov:var(--color-white-a10)] active:[--_ov:var(--color-black-a16)]',
    'data-[force=hover]:[--_ov:var(--color-white-a10)] data-[force=active]:[--_ov:var(--color-black-a16)]',
    siteDisabledClass,
  ].join(' '),
  'site-white': [
    siteShared,
    '[--_bg:var(--color-white)] [--_fg:var(--color-neutral-2200)] [--_bd:transparent] [--_sh:none]',
    'hover:[--_ov:var(--color-primary-a08)] active:[--_ov:var(--color-primary-a16)]',
    'data-[force=hover]:[--_ov:var(--color-primary-a08)] data-[force=active]:[--_ov:var(--color-primary-a16)]',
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
