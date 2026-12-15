import type { BadgeSize, BadgeTone, BadgeVariant } from './types';

/**
 * The DS badge is drawn from private custom properties (`--_h`, `--_px`, `--_bg`, `--_fg`); tones and the
 * outline variant only change those.
 */
export const baseClass = [
  '[--_h:var(--size-icon-md)] [--_px:var(--space-8)] [--_bg:var(--bg-muted)] [--_fg:var(--fg-default)]',
  'box-border inline-flex w-max max-w-[min(100%,calc(8ch+var(--_px)*2))] shrink-0 items-center justify-center gap-1 h-(--_h) px-(--_px) rounded-full',
  'has-[svg]:max-w-none has-[[data-slot=badge-dot]]:max-w-none has-[[data-slot=badge-dot]]:whitespace-nowrap has-[svg]:whitespace-nowrap has-[svg]:*:contents',
  'bg-(color:--_bg) text-(color:--_fg) text-body-sm font-medium text-center whitespace-normal break-all select-none',
  '[&_svg]:size-icon-xs [&_svg]:[stroke-width:2]',
  'data-[variant=outline]:[--_ring:var(--border-default)] data-[variant=outline]:[box-shadow:inset_0_0_0_var(--border-width)_var(--_ring)]',
  'data-[variant=outline]:not-data-[tone]:[--_bg:var(--bg-surface)]',
  'data-[variant=outline]:data-[tone]:[--_ring:color-mix(in_srgb,var(--_fg)_40%,transparent)]',
].join(' ');

export const sizeClass: Record<BadgeSize, string> = {
  sm: '',
  md: '[--_h:var(--size-icon-lg)] [--_px:var(--space-12)]',
};

export const toneClass: Record<BadgeTone, string> = {
  neutral: '',
  brand: '[--_bg:var(--bg-neutral-subtle)] [--_fg:var(--fg-default)]',
  success: '[--_bg:var(--bg-success-subtle)] [--_fg:var(--fg-success)]',
  warning: '[--_bg:var(--bg-warning-subtle)] [--_fg:var(--fg-warning)]',
  danger: '[--_bg:var(--bg-danger-subtle)] [--_fg:var(--fg-danger)]',
  info: '[--_bg:var(--bg-info-subtle)] [--_fg:var(--fg-info)]',
};

export const dotClass =
  '[--_fg:var(--fg-default)] inline-block size-3 shrink-0 rounded-full bg-(color:--_fg)';

export const toneAlias: Record<BadgeVariant, BadgeTone> = {
  neutral: 'neutral',
  brand: 'brand',
  success: 'success',
  warning: 'warning',
  danger: 'danger',
  info: 'info',
  primary: 'brand',
  'primary-light': 'brand',
  rosy: 'neutral',
  'info-light': 'info',
  error: 'danger',
  'error-light': 'danger',
};
