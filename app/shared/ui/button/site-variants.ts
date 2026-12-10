import type { ButtonDsSize, ButtonSiteVariant } from './types';

const siteShared = 'rounded-sm font-site-mono uppercase';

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
    'isolate backdrop-blur-site-lg',
    '[--_bg:var(--color-site-brand)] [--_fg:var(--fg-on-primary)] [--_bd:transparent] [--_sh:none]',
    '[transition:background-color_var(--duration-slow)_var(--ease-standard),box-shadow_var(--duration-base)_var(--ease-standard),transform_var(--duration-slow)_var(--ease-standard)]',
    'hover:[--_ov:transparent] hover:[--_sh:var(--shadow-site-primary-hover)] hover:[transform:translateY(calc(var(--border-width)*-1))]',
    'data-[force=hover]:[--_ov:transparent] data-[force=hover]:[--_sh:var(--shadow-site-primary-hover)] data-[force=hover]:[transform:translateY(calc(var(--border-width)*-1))]',
    'active:[--_bg:var(--color-site-brand-pressed)] active:[--_ov:transparent] active:[--_sh:none] active:[transform:none]',
    'data-[force=active]:[--_bg:var(--color-site-brand-pressed)] data-[force=active]:[--_ov:transparent] data-[force=active]:[--_sh:none] data-[force=active]:[transform:none]',
    siteDisabledClass,
  ].join(' '),
  'site-glass': [
    siteShared,
    'backdrop-blur-site-sm',
    '[--_bg:var(--color-site-glass-14)] [--_fg:var(--fg-on-primary)] [--_bd:var(--color-site-button-stroke)] [--_sh:none]',
    'hover:[--_ov:var(--color-site-overlay-hover)] active:[--_ov:var(--color-site-overlay-pressed)]',
    'data-[force=hover]:[--_ov:var(--color-site-overlay-hover)] data-[force=active]:[--_ov:var(--color-site-overlay-pressed)]',
    siteDisabledClass,
  ].join(' '),
  'site-white': [
    siteShared,
    '[--_bg:var(--color-site-bg-light)] [--_fg:var(--color-site-text-dark)] [--_bd:transparent] [--_sh:none]',
    'hover:[--_ov:var(--color-site-overlay-brand-hover)] active:[--_ov:var(--color-site-overlay-brand-pressed)]',
    'data-[force=hover]:[--_ov:var(--color-site-overlay-brand-hover)] data-[force=active]:[--_ov:var(--color-site-overlay-brand-pressed)]',
    siteDisabledClass,
  ].join(' '),
};

/** Site buttons are 40px (`md`) and 52px (`lg`); type is 14/20 and 16/24 DM Mono. */
export const siteSizeClass: Record<ButtonDsSize | 'xl', string> = {
  sm: 'text-site-label-sm',
  md: 'text-site-label-sm',
  lg: '[--_h:var(--spacing-site-control-lg)] text-site-label',
  xl: '[--_h:var(--spacing-site-control-lg)] text-site-label',
};

export function isSiteVariant(variant: string): variant is ButtonSiteVariant {
  return variant in siteVariantClass;
}
