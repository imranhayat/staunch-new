import type { DateTileStatus } from './types';

export const dateTileClass =
  'box-border flex size-12 shrink-0 flex-col items-center justify-center overflow-hidden rounded-tag border';

export const monthClass = 'w-full text-center font-medium leading-4 tracking-wider uppercase';

/** Added after `cn`: tailwind-merge does not know `text-xxs` as a size and would drop it next to a text colour. */
export const monthSizeClass = 'text-xxs';

export const dayClass =
  'grid w-full flex-1 place-items-center text-heading-sm font-semibold text-fg-default';

export const statusClass: Record<DateTileStatus, { day: string; month: string; root: string }> = {
  neutral: {
    root: 'border-subtle',
    month: 'bg-bg-muted text-fg-secondary',
    day: '',
  },
  attended: {
    root: 'border-[color-mix(in_srgb,var(--fg-success)_20%,transparent)]',
    month: 'bg-[color-mix(in_srgb,var(--fg-success)_14%,var(--bg-success-subtle))] text-fg-success',
    day: 'bg-bg-success-subtle',
  },
  missed: {
    root: 'border-[color-mix(in_srgb,var(--fg-danger)_20%,transparent)]',
    month: 'bg-[color-mix(in_srgb,var(--fg-danger)_14%,var(--bg-danger-subtle))] text-fg-danger',
    day: 'bg-bg-danger-subtle',
  },
  upcoming: {
    root: 'border-[color-mix(in_srgb,var(--bg-primary)_25%,transparent)]',
    month: 'bg-[color-mix(in_srgb,var(--bg-primary)_16%,var(--bg-primary-subtle))] text-fg-primary',
    day: 'bg-bg-primary-subtle',
  },
  pending: {
    root: 'border-[color-mix(in_srgb,var(--fg-warning)_22%,transparent)]',
    month: 'bg-[color-mix(in_srgb,var(--fg-warning)_16%,var(--bg-warning-subtle))] text-fg-warning',
    day: 'bg-bg-warning-subtle',
  },
};
