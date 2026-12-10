import type { ComponentType } from 'react';

import {
  BellIcon,
  CircleAlertIcon,
  CircleCheckIcon,
  InfoIcon,
  TriangleAlertIcon,
} from '@/shared/ui/icons';

import type { BannerTone } from './types';

export const rootClass = [
  'flex min-h-control-lg items-center gap-3 px-6 py-2 text-left text-body-base font-regular text-fg-default',
  '[--_bg:var(--bg-info-subtle)] [--_tone:var(--fg-info)] bg-(color:--_bg)',
  'has-[[data-slot=banner-title]]:items-start max-sm:flex-wrap max-sm:px-4',
].join(' ');

export const toneClass: Record<BannerTone, string> = {
  info: '',
  brand: '[--_bg:var(--bg-primary-subtle)] [--_tone:var(--fg-primary)]',
  success: '[--_bg:var(--bg-success-subtle)] [--_tone:var(--fg-success)]',
  warning: '[--_bg:var(--bg-warning-subtle)] [--_tone:var(--fg-warning)]',
  danger: '[--_bg:var(--bg-danger-subtle)] [--_tone:var(--fg-danger)]',
  neutral: '[--_bg:var(--bg-muted)] [--_tone:var(--fg-secondary)]',
  primary: '[--_bg:var(--bg-primary)] [--_tone:var(--fg-on-primary)] text-fg-on-primary',
};

export const toneIcon: Record<BannerTone, ComponentType<{ className?: string }>> = {
  info: InfoIcon,
  brand: InfoIcon,
  success: CircleCheckIcon,
  warning: TriangleAlertIcon,
  danger: CircleAlertIcon,
  neutral: BellIcon,
  primary: InfoIcon,
};

export const iconClass = 'text-(color:--_tone)';

export const textClass = 'min-w-0 flex-1';

export const titleClass = 'block text-label-base font-medium';

export const actionClass = 'ms-auto flex flex-wrap items-center gap-2 max-sm:ms-0';

/** The DS recolours the dismiss ghost button inside a primary banner. */
export const primaryCloseClass = '[--_fg:var(--fg-on-primary)]';
