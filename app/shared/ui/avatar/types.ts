import type { HTMLAttributes } from 'react';

export const AVATAR_SIZES = ['16', '24', '32', '40', '48', '56', '80'] as const;

export type AvatarPixelSize = (typeof AVATAR_SIZES)[number];

/** Design System size names: xs 24, sm 32, md 40, lg 56. */
export const AVATAR_DS_SIZES = ['xs', 'sm', 'md', 'lg'] as const;

export type AvatarDsSize = (typeof AVATAR_DS_SIZES)[number];

export type AvatarSize = AvatarPixelSize | AvatarDsSize;

export type AvatarShape = 'circular' | 'rectangular';

/** `neutral` and `brand` are the DS tones; the eight colours are the design file's optional palette. */
export type AvatarTone =
  'neutral' | 'brand' | 'purple' | 'blue' | 'green' | 'red' | 'amber' | 'cyan' | 'pink' | 'indigo';

export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  alt?: string;
  shape?: AvatarShape;
  size?: AvatarSize;
  src?: string;
  tone?: AvatarTone;
}

export type { AvatarGroupProps } from '../avatar-group/types';
