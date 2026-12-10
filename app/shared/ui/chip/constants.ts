import type { ChipSize } from './types';

/**
 * The DS draws a chip from private custom properties (`--_h`, `--_bg`, `--_bd`, `--_fg`, `--_ov`).
 * States only change those. `--_ov` is registered in `ds-motion.css`, which lets it transition.
 */
export const baseClass = [
  'group/chip relative inline-flex shrink-0 items-center gap-2 font-body font-medium whitespace-nowrap outline-none select-none',
  String.raw`[--_h:calc(var(--size-control-sm)_-_var(--space-4))]`,
  '[--_bg:var(--bg-raised)] [--_bd:var(--border-subtle)] [--_fg:var(--fg-secondary)]',
  'h-(--_h) rounded-full border border-(color:--_bd) bg-(color:--_bg) px-3 text-label-sm text-(color:--_fg)',
  '[background-image:linear-gradient(var(--_ov),var(--_ov))] [background-origin:border-box] shadow-sm',
  String.raw`[transition:--\_ov_var(--duration-fast)_var(--ease-standard)]`,
  'aria-pressed:[--_bg:var(--bg-primary-subtle)] aria-pressed:[--_bd:var(--bg-primary)] aria-pressed:[--_fg:var(--fg-primary)] aria-pressed:shadow-none',
  'aria-pressed:focus-visible:[--_bd:var(--border-focus)] aria-pressed:focus-visible:shadow-focus',
].join(' ');

export const sizeClass: Record<ChipSize, string> = {
  sm: '',
  md: String.raw`[--_h:var(--size-control-sm)] text-label-base`,
  lg: String.raw`[--_h:var(--size-control-sm)] text-label-base`,
};

export const choiceClass = [
  'aria-pressed:[--_bd:color-mix(in_srgb,var(--fg-primary)_40%,transparent)]',
  'aria-pressed:focus-visible:[--_bd:color-mix(in_srgb,var(--fg-primary)_40%,transparent)]',
  'disabled:aria-pressed:[--_bg:var(--bg-primary-subtle)] disabled:aria-pressed:[--_fg:var(--fg-primary)]',
  'disabled:aria-pressed:[--_bd:color-mix(in_srgb,var(--fg-primary)_40%,transparent)]',
].join(' ');

/** Chips that are a `<button>`: hover, pressed, focus and disabled. */
export const interactiveClass = [
  'cursor-pointer',
  // Design file: an unpressed chip only darkens its text on hover; no overlay on hover or press.
  'not-aria-pressed:hover:[--_fg:var(--fg-default)]',
  'focus-visible:[--_bd:var(--border-focus)] focus-visible:shadow-focus',
  'disabled:cursor-not-allowed disabled:[--_bg:var(--bg-muted)] disabled:[--_bd:transparent] disabled:[--_fg:var(--fg-muted)] disabled:[--_ov:transparent] disabled:shadow-none',
  'disabled:aria-pressed:[--_bg:var(--bg-muted)] disabled:aria-pressed:[--_bd:transparent] disabled:aria-pressed:[--_fg:var(--fg-muted)] disabled:aria-pressed:shadow-none',
  'disabled:not-aria-pressed:hover:[--_fg:var(--fg-default)] disabled:hover:[--_ov:var(--state-hover)] disabled:active:[--_ov:var(--state-pressed)]',
].join(' ');

export const previewHoverClass = '';

export const previewUnselectedHoverClass = '[--_fg:var(--fg-default)]';

export const checkClass = 'size-icon-sm shrink-0';

export const iconClass = 'flex size-icon-sm shrink-0 items-center [&_svg]:size-icon-sm';

export const removeClass = [
  '-ml-1 -mr-2 grid size-icon-md shrink-0 cursor-pointer place-items-center rounded-tag border-0 bg-transparent p-0 text-fg-secondary outline-none',
  'hover:bg-state-hover hover:text-fg-default active:bg-state-pressed focus-visible:shadow-focus',
  'disabled:cursor-not-allowed',
].join(' ');

export const mainClass =
  'inline-flex items-center gap-2 rounded-full border-0 bg-transparent p-0 text-inherit outline-none focus-visible:shadow-focus';
