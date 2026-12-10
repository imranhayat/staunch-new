import { iconClass, toneIcon } from './constants';
import type { BannerVariant } from './types';
import { resolveTone } from './utils';

export function BannerIcon({ variant }: { variant: BannerVariant }) {
  const Icon = toneIcon[resolveTone(variant)];

  return <Icon className={iconClass} data-slot="banner-icon" />;
}
