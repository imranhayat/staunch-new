import type { CardPadding, CardSize } from './types';

export function resolvePadding(padding?: CardPadding, size?: CardSize) {
  const resolved = padding ?? (size === 'sm' || size === 'lg' ? size : undefined);
  return resolved === 'sm' || resolved === 'lg' ? resolved : undefined;
}
