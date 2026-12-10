import type { ChoiceCardSize } from './types';

/** A choice row: subtle edge, selected fill, 12px padding (the DS row), `size` only changes the vertical padding and radius. */
export const cardBaseClass = [
  'relative box-border flex w-full cursor-pointer items-center overflow-hidden border border-solid px-3',
  'has-[:disabled]:cursor-not-allowed has-[:disabled]:text-fg-muted',
  '[&_[data-slot=input-helper]]:mt-0 [&_[data-slot$=-field]]:gap-3',
].join(' ');

export const cardSizeClass: Record<ChoiceCardSize, string> = {
  large: 'rounded-md py-3',
  medium: 'rounded-sm py-2',
};

export const cardDefaultClass = 'border-subtle';

export const cardHoverClass =
  'border-subtle bg-[image:linear-gradient(var(--state-hover),var(--state-hover))]';

const selectedFillClass = 'bg-[color-mix(in_srgb,var(--bg-primary)_8%,var(--bg-surface))]';

const selectedEdgeClass = 'border-[color-mix(in_srgb,var(--bg-primary)_40%,transparent)]';

export const cardSelectedClass = `${selectedEdgeClass} ${selectedFillClass} [&_[data-slot=choice-icon]]:text-bg-primary!`;

export const cardLiveClass = [
  cardDefaultClass,
  'has-[:checked]:border-[color-mix(in_srgb,var(--bg-primary)_40%,transparent)] has-[:checked]:bg-[color-mix(in_srgb,var(--bg-primary)_8%,var(--bg-surface))]',
  'has-[:checked]:hover:border-[color-mix(in_srgb,var(--bg-primary)_40%,transparent)] has-[:checked]:hover:bg-[color-mix(in_srgb,var(--bg-primary)_8%,var(--bg-surface))]',
  'has-[:checked]:[&_[data-slot=choice-icon]]:text-bg-primary!',
].join(' ');

export const fieldClass =
  'w-full [&_[data-slot=checkbox-text]]:flex-1 [&_[data-slot=radio-text]]:flex-1 [&_[data-slot=switch-text]]:flex-1';
