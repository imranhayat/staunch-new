import { cn } from '@/shared/lib/utils';

import type { MobilePlatform } from '../../../mobile-content';
import { StatusBar } from './StatusBar';

const BUTTONS: Record<MobilePlatform, readonly string[]> = {
  and: ['pwr', 'vol'],
  ios: ['act', 'vup', 'vdn', 'pwr'],
};

interface DeviceFrameProps {
  alt: string;
  dark: boolean;
  /** The home bar is hidden on screens that draw their own bottom edge. */
  homeBar: boolean;
  /** The phone sits at the bottom of its panel instead of the top. */
  low: boolean;
  platform: MobilePlatform;
  src: string;
}

/** A phone drawn in CSS: iOS has a titanium frame and dynamic island, Android a champagne frame and punch-hole camera. */
export function DeviceFrame({ alt, dark, homeBar, low, platform, src }: DeviceFrameProps) {
  return (
    <div className={cn('mobile-device', `mobile-${platform}`, low && 'is-low')}>
      {BUTTONS[platform].map((key) => (
        <span aria-hidden className={`mobile-btn mobile-btn-${key}`} key={`${platform}-${key}`} />
      ))}
      <div className="mobile-body">
        <div className="mobile-glass">
          <img alt={alt} decoding="async" height={1296} key={src} src={src} width={600} />
          <i aria-hidden className={platform === 'ios' ? 'mobile-island' : 'mobile-punch'} />
          <StatusBar
            className={dark ? 'text-neutral-150' : 'text-neutral-2200'}
            platform={platform}
          />
          {homeBar ? <i aria-hidden className={cn('mobile-home', dark && 'is-dark')} /> : null}
        </div>
      </div>
    </div>
  );
}
