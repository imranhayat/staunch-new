import type { StatIconTone } from './types';

export const statIconClass =
  'grid size-control-lg shrink-0 place-items-center rounded-full bg-bg-muted text-fg-secondary';

export const statIconToneClass: Record<StatIconTone, string> = {
  neutral: '',
  success: 'bg-bg-success-subtle text-fg-success',
  warning: 'bg-bg-warning-subtle text-fg-warning',
  danger: 'bg-bg-danger-subtle text-fg-danger',
  brand: 'bg-bg-primary-subtle text-fg-primary',
};
