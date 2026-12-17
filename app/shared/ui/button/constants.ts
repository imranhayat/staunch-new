import { siteVariantClass } from './site-variants';
import type { ButtonDsSize, ButtonDsVariant } from './types';

export const ICON_SIZES = new Set<string>(['icon-sm', 'icon-md', 'icon-lg', 'icon-xl']);

/**
 * The DS draws every button from private custom properties on the element (`--_bg`, `--_fg`, `--_bd`,
 * `--_sh`, `--_ov`, `--_h`, `--_px`, `--_icon`). Variants and states only change those, so the same
 * cascade works here. `--_ov` is registered in `ds-motion.css`, which is what lets it transition.
 */
export const baseClass = [
  'group/button relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 font-body font-medium whitespace-nowrap no-underline outline-none select-none',
  '[--_h:var(--size-control-md)] [--_px:var(--space-16)] [--_icon:var(--size-icon-md)]',
  '[--_bg:var(--bg-primary)] [--_fg:var(--fg-on-primary)] [--_bd:transparent] [--_sh:var(--shadow-sm)]',
  'h-(--_h) rounded-md border border-(color:--_bd) bg-(color:--_bg) px-(--_px) text-body-base text-(color:--_fg)',
  '[background-image:linear-gradient(var(--_ov),var(--_ov))] [background-origin:border-box] [box-shadow:var(--_sh)]',
  String.raw`[transition:--\_ov_var(--duration-fast)_var(--ease-standard),transform_var(--duration-fast)_var(--ease-standard)]`,
  'hover:[--_ov:var(--state-hover)] active:[--_ov:var(--state-pressed)]',
  'focus-visible:[--_bd:var(--border-focus)] focus-visible:[box-shadow:var(--shadow-focus)]',
  // Static state specimens (`data-force`), same properties as :hover / :active / :focus-visible.
  'data-[force=hover]:[--_ov:var(--state-hover)] data-[force=active]:[--_ov:var(--state-pressed)]',
  'data-[force=focus]:[--_bd:var(--border-focus)] data-[force=focus]:[box-shadow:var(--shadow-focus)]',
  'disabled:cursor-not-allowed disabled:[--_bg:var(--bg-muted)] disabled:[--_bd:transparent] disabled:[--_fg:var(--fg-muted)] disabled:[--_ov:transparent] disabled:[--_sh:none]',
  'aria-disabled:cursor-not-allowed aria-disabled:[--_bg:var(--bg-muted)] aria-disabled:[--_bd:transparent] aria-disabled:[--_fg:var(--fg-muted)] aria-disabled:[--_ov:transparent] aria-disabled:[--_sh:none]',
  'aria-busy:pointer-events-none',
].join(' ');

/** Invisible 44px hit area on controls under 44px (`.btn::after` in the DS). */
export const hitAreaClass =
  "after:absolute after:inset-[min(--spacing(0),calc((var(--_h)_-_var(--size-hit-min))/2))] after:content-['']";

/**
 * Same 44px hit area for the text link (a 16px-tall target): a message that appears above it when a
 * field loses focus moves it a few pixels between mouse down and mouse up, and the click would be lost.
 */
export const linkHitAreaClass =
  "after:absolute after:inset-x-0 after:top-1/2 after:h-hit-min after:-translate-y-1/2 after:content-['']";

export const blockClass = 'flex w-full';

const primaryGlowClass = [
  "before:pointer-events-none before:absolute before:-inset-[60%] before:-z-1 before:opacity-0 before:content-['']",
  'before:[background:conic-gradient(from_0deg,var(--spin-1),var(--spin-2),var(--spin-3),var(--fg-accent),var(--spin-1))]',
  'before:[filter:blur(var(--space-12))] before:transition-opacity before:duration-slow before:ease-standard',
  String.raw`before:animate-[\_btnSpin_3.6s_var(--ease-linear)_infinite] before:motion-reduce:animate-none`,
  'hover:before:opacity-100 focus-visible:before:opacity-100 active:before:opacity-0',
  'data-[force=hover]:before:opacity-100 data-[force=focus]:before:opacity-100 data-[force=active]:before:opacity-0',
  'disabled:before:hidden aria-disabled:before:hidden',
].join(' ');

export const variantClass: Record<ButtonDsVariant, string> = {
  ...siteVariantClass,
  primary: [
    'isolate overflow-hidden',
    '[--_bg:var(--bg-primary)] [--_fg:var(--fg-on-primary)] [--_bd:transparent] [--_sh:none]',
    '[transition:background-color_var(--duration-slow)_var(--ease-standard),box-shadow_var(--duration-base)_var(--ease-standard),transform_var(--duration-slow)_var(--ease-standard)]',
    // Design file: hover is a 1px lift with the purple glow shadow and no overlay; pressed deepens the fill.
    'hover:[--_ov:transparent] hover:[--_sh:var(--shadow-primary-hover)] hover:[transform:translateY(calc(var(--border-width)*-1))]',
    'data-[force=hover]:[--_ov:transparent] data-[force=hover]:[--_sh:var(--shadow-primary-hover)] data-[force=hover]:[transform:translateY(calc(var(--border-width)*-1))]',
    'active:[--_bg:var(--bg-primary-pressed-deep)] active:[--_ov:transparent] active:[--_sh:var(--shadow-primary-pressed)] active:[transform:none] active:[transition-duration:600ms]',
    'data-[force=active]:[--_bg:var(--bg-primary-pressed-deep)] data-[force=active]:[--_ov:transparent] data-[force=active]:[--_sh:var(--shadow-primary-pressed)] data-[force=active]:[transform:none]',
    'disabled:[background-image:none] aria-disabled:[background-image:none]',
    'disabled:active:[--_bg:var(--bg-primary-pressed)] aria-disabled:active:[--_bg:var(--bg-primary-pressed)]',
    'disabled:hover:[--_sh:none] aria-disabled:hover:[--_sh:none] disabled:active:[--_sh:none] aria-disabled:active:[--_sh:none]',
    'disabled:hover:[transform:none] aria-disabled:hover:[transform:none]',
    primaryGlowClass,
  ].join(' '),
  secondary: [
    '[--_bg:var(--bg-surface)] [--_fg:var(--fg-default)] [--_bd:var(--border-default)] [--_sh:none]',
    '[background-image:linear-gradient(var(--_ov),var(--_ov)),linear-gradient(180deg,var(--bg-raised),var(--gradient-secondary-bottom))]',
    'hover:[box-shadow:var(--shadow-md)] active:[box-shadow:none] active:[transform:scale(0.97)_translateY(var(--border-width))]',
    'data-[force=hover]:[box-shadow:var(--shadow-md)] data-[force=active]:[box-shadow:none] data-[force=active]:[transform:scale(0.97)_translateY(var(--border-width))]',
    'disabled:[background-image:none] aria-disabled:[background-image:none]',
    'disabled:active:[transform:translateY(var(--border-width))] aria-disabled:active:[transform:translateY(var(--border-width))]',
  ].join(' '),
  tonal:
    '[--_bg:var(--bg-primary-subtle)] [--_fg:var(--fg-primary)] [--_bd:transparent] [--_sh:none]',
  ghost: [
    '[--_bg:transparent] [--_fg:var(--fg-default)] [--_bd:transparent] [--_sh:none] [--_tint:transparent]',
    // Design file: purple tint under the grey overlay on hover, and a 0.96 press.
    '[background-image:linear-gradient(var(--_ov),var(--_ov)),linear-gradient(var(--_tint),var(--_tint))]',
    'hover:[--_tint:var(--state-ghost-hover)] data-[force=hover]:[--_tint:var(--state-ghost-hover)]',
    'active:[--_tint:var(--state-ghost-hover)] data-[force=active]:[--_tint:var(--state-ghost-hover)]',
    'active:[transform:scale(0.96)] data-[force=active]:[transform:scale(0.96)]',
    'disabled:[--_bg:transparent] aria-disabled:[--_bg:transparent]',
    'disabled:[--_tint:transparent] aria-disabled:[--_tint:transparent]',
    'disabled:hover:[--_tint:transparent] aria-disabled:hover:[--_tint:transparent] disabled:active:[transform:none] aria-disabled:active:[transform:none]',
  ].join(' '),
  danger: '[--_bg:var(--bg-danger)] [--_fg:var(--fg-on-primary)] [--_bd:transparent]',
  tertiary: [
    '[--_bg:transparent] [--_fg:var(--fg-default)] [--_bd:transparent] [--_sh:none]',
    'active:[transform:scale(0.97)] data-[force=active]:[transform:scale(0.97)]',
    'disabled:active:[transform:none] aria-disabled:active:[transform:none]',
    'disabled:hover:[--_ov:var(--state-hover)] aria-disabled:hover:[--_ov:var(--state-hover)]',
    'disabled:active:[--_ov:var(--state-pressed)] aria-disabled:active:[--_ov:var(--state-pressed)]',
  ].join(' '),
};

/**
 * Context comes from `data-slot` ancestors (no props): `page-actions` lifts text buttons on hover
 * (`pageActionsLiftClass`), and `dialog-content` / `detail-panel` grow a small button to 40px (below).
 * `xl` is the legacy 56px size and the default, as before the Design System port.
 */
export const sizeClass: Record<ButtonDsSize | 'xl', string> = {
  sm: [
    'rounded-md in-data-[slot=table-toolbar]:rounded-sm [--_h:var(--size-control-sm)] [--_px:var(--space-12)] [--_icon:calc(var(--size-icon-sm)_-_var(--space-2))] text-body-sm',
    'in-data-[slot=dialog-content]:[--_h:var(--size-control-md)] in-data-[slot=dialog-content]:[--_px:var(--space-16)] in-data-[slot=dialog-content]:text-body-base',
    'in-data-[slot=detail-panel]:[--_h:var(--size-control-md)] in-data-[slot=detail-panel]:[--_px:var(--space-16)] in-data-[slot=detail-panel]:text-body-base',
  ].join(' '),
  md: '',
  lg: '[--_h:var(--size-control-lg)] [--_px:var(--space-24)] text-body-lg',
  xl: '[--_h:calc(var(--size-control-lg)_+_var(--space-8))] [--_px:var(--space-32)] text-body-lg',
};

/** Square button (`.icon-btn`): width follows the height, the glyph is 16 / 20 / 24. */
export const iconOnlySizeClass: Record<ButtonDsSize | 'xl', string> = {
  sm: 'w-(--_h) px-0 [--_icon:var(--size-icon-sm)]',
  md: 'w-(--_h) px-0',
  lg: 'w-(--_h) px-0 [--_icon:var(--size-icon-lg)]',
  xl: 'w-(--_h) px-0 [--_icon:var(--size-icon-lg)]',
};

export const headerLiftTransform =
  'in-data-[slot=page-actions]:hover:[transform:translateY(calc(var(--border-width)*-1))] in-data-[slot=page-actions]:disabled:hover:[transform:none] in-data-[slot=page-actions]:aria-disabled:hover:[transform:none]';
const headerLift = `in-data-[slot=page-actions]:hover:[box-shadow:var(--shadow-header-hover)] ${headerLiftTransform}`;

export const pageActionsLiftClass: Record<ButtonDsVariant, string> = {
  // Primary takes `shadow-primary-hover` from the variant (design file), the header only adds the lift.
  primary: headerLiftTransform,
  secondary: `in-data-[slot=page-actions]:hover:[box-shadow:var(--shadow-md)] ${headerLiftTransform}`,
  tonal: headerLift,
  ghost: headerLift,
  danger: headerLift,
  tertiary: headerLift,
  'site-primary': '',
  'site-glass': '',
  'site-white': '',
  'site-outline': '',
  'site-soft': '',
};

export const busyClass = [
  'pointer-events-none isolate overflow-hidden before:hidden [background-image:none]',
  'data-[state=busy]:aria-disabled:[--_bg:var(--bg-muted)] data-[state=busy]:aria-disabled:[--_fg:var(--fg-muted)] data-[state=busy]:aria-disabled:[--_bd:transparent]',
].join(' ');

export const linkClass = [
  'group/button relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xs border-0 bg-transparent p-0 font-body font-medium whitespace-nowrap text-fg-primary underline outline-none select-none',
  '[--_icon:var(--size-icon-md)]',
  'hover:text-fg-default active:text-fg-default focus-visible:[box-shadow:var(--shadow-focus)]',
  'disabled:cursor-not-allowed disabled:text-fg-muted aria-disabled:cursor-not-allowed aria-disabled:text-fg-muted',
  'aria-busy:pointer-events-none',
].join(' ');

export const linkSizeClass: Record<ButtonDsSize | 'xl', string> = {
  sm: 'text-body-sm [--_icon:var(--size-icon-sm)]',
  md: 'text-body-base',
  lg: 'text-body-lg',
  xl: 'text-body-lg',
};

/** Actions inside an empty state are always small (32px), whatever size the caller passed. */
export const emptyStateActionClass = [
  'in-data-[slot=empty-state]:[--_h:var(--size-control-sm)] in-data-[slot=empty-state]:[--_px:var(--space-12)] in-data-[slot=empty-state]:text-body-sm',
  'in-data-[slot=empty-state]:rounded-md in-data-[slot=empty-state]:[--_icon:calc(var(--size-icon-sm)_-_var(--space-2))]',
].join(' ');
