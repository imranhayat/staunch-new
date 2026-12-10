import type { TypographyVariant } from '@/shared/ui/Typography';

import type { AvatarDsSize, AvatarPixelSize, AvatarTone } from './types';

export const UNKNOWN_SRC = '/images/avatar/unknown.png';

export const rootClass =
  'inline-flex shrink-0 items-center justify-center overflow-clip select-none';

export const sizeClass: Record<AvatarPixelSize, string> = {
  '16': '[--_s:16px] size-(--_s)',
  '24': '[--_s:24px] size-(--_s)',
  '32': '[--_s:32px] size-(--_s)',
  '40': '[--_s:40px] size-(--_s)',
  '48': '[--_s:48px] size-(--_s)',
  '56': '[--_s:56px] size-(--_s)',
  '80': '[--_s:80px] size-(--_s)',
};

/** Design file: the rounded square is 10px (`rounded-row`) from 24 to 56; 16 and 80 are not drawn there. */
export const rectangularRadiusClass: Record<AvatarPixelSize, string> = {
  '16': 'rounded-[2px]',
  '24': 'rounded-row',
  '32': 'rounded-row',
  '40': 'rounded-row',
  '48': 'rounded-row',
  '56': 'rounded-row',
  '80': 'rounded-xl',
};

export const imageClass = 'size-full object-cover';

export const toneClass: Record<AvatarTone, string> = {
  neutral: 'bg-bg-avatar text-fg-avatar',
  brand: 'bg-bg-primary-subtle text-fg-primary',
  purple: 'bg-bg-avatar-purple text-fg-avatar-purple',
  blue: 'bg-bg-avatar-blue text-fg-avatar-blue',
  green: 'bg-bg-avatar-green text-fg-avatar-green',
  red: 'bg-bg-avatar-red text-fg-avatar-red',
  amber: 'bg-bg-avatar-amber text-fg-avatar-amber',
  cyan: 'bg-bg-avatar-cyan text-fg-avatar-cyan',
  pink: 'bg-bg-avatar-pink text-fg-avatar-pink',
  indigo: 'bg-bg-avatar-indigo text-fg-avatar-indigo',
};

/** Design file: initials are weight 600 at every size. */
export const initialsWeightClass = 'font-semibold';

export const unknownClass = 'bg-bg-muted';

/** Outline user glyph at half the avatar size, in secondary text colour (`.avatar .icon`). */
export const fallbackIconClass = 'size-[calc(var(--_s)/2)] text-fg-secondary';

/** DS type style per size: label-sm up to 32, label-base for 40 and 48, label-lg from 56. */
export const initialsVariant: Record<AvatarPixelSize, TypographyVariant> = {
  '16': 'label-sm',
  '24': 'label-sm',
  '32': 'label-sm',
  '40': 'label-base',
  '48': 'label-base',
  '56': 'label-lg',
  '80': 'label-lg',
};

export const dsSizeAlias: Record<AvatarDsSize, AvatarPixelSize> = {
  xs: '24',
  sm: '32',
  md: '40',
  lg: '56',
};
