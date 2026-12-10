import { iconClass, toneIcon } from './constants';
import type { AlertVariant } from './types';
import { resolveTone } from './utils';

export function AlertIcon({ variant }: { variant: AlertVariant }) {
  const Icon = toneIcon[resolveTone(variant)];

  return <Icon className={iconClass} data-slot="alert-icon" />;
}
