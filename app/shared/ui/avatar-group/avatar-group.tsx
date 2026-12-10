import type { AvatarGroupProps } from './types';
import { getAvatarGroupClassName } from './utils';

/** Overlapping avatars, each ringed in the surface colour. Give every avatar the same size. */
export function AvatarGroup({ className, ...props }: AvatarGroupProps) {
  return (
    <span {...props} className={getAvatarGroupClassName(className)} data-slot="avatar-group" />
  );
}
