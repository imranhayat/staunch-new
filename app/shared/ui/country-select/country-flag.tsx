import { useState } from 'react';

import { DEFAULT_SIZE, flagImageClass } from './constants';
import type { CountryFlagProps } from './types';
import { getFlagClassName, getFlagSrc } from './utils';

export function CountryFlag({ className, country, size = DEFAULT_SIZE }: CountryFlagProps) {
  const src = getFlagSrc(country);
  const [failedSrc, setFailedSrc] = useState<string | undefined>();
  const showImage = Boolean(src) && src !== failedSrc;

  return (
    <span className={getFlagClassName(size, className)} data-size={size} data-slot="country-flag">
      {showImage ? (
        <img alt="" className={flagImageClass} onError={() => setFailedSrc(src)} src={src} />
      ) : null}
    </span>
  );
}
