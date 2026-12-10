import type { ComponentType } from 'react';

import {
  BellIcon,
  CircleAlertIcon,
  CircleCheckIcon,
  InfoIcon,
  TriangleAlertIcon,
} from '@/shared/ui/icons';

import type { AlertTone } from './types';

export const rootClass = [
  'flex items-start gap-3 rounded-md px-4 py-3 text-left text-body-base font-regular text-fg-default',
  '[--_bg:var(--bg-info-subtle)] [--_tone:var(--fg-info)] bg-(color:--_bg)',
  '[&_a:not([data-slot=button])]:text-inherit [&_a:not([data-slot=button])]:underline [&_a:not([data-slot=button])]:focus-visible:rounded-xs [&_a:not([data-slot=button])]:focus-visible:shadow-focus',
].join(' ');

export const toneClass: Record<AlertTone, string> = {
  info: '',
  success: '[--_bg:var(--bg-success-subtle)] [--_tone:var(--fg-success)]',
  warning: '[--_bg:var(--bg-warning-subtle)] [--_tone:var(--fg-warning)]',
  danger: '[--_bg:var(--bg-danger-subtle)] [--_tone:var(--fg-danger)]',
  neutral: '[--_bg:var(--bg-muted)] [--_tone:var(--fg-secondary)]',
};

export const toneIcon: Record<AlertTone, ComponentType<{ className?: string }>> = {
  info: InfoIcon,
  success: CircleCheckIcon,
  warning: TriangleAlertIcon,
  danger: CircleAlertIcon,
  neutral: BellIcon,
};

export const iconClass = 'text-(color:--_tone)';

export const contentClass = 'min-w-0 flex-1';

export const titleClass = 'text-label-base font-medium';

export const descriptionClass = 'text-body-base font-regular';

export const actionClass = 'mt-2 flex flex-wrap gap-2';

export const closeClass = '-my-1 -me-2';
