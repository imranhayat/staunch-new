import { cn } from '@/shared/lib/utils';
import { Segmented, SegmentedItem } from '@/shared/ui/segmented';
import { Switch } from '@/shared/ui/switch';

import { MOBILE_ACCENTS, type MobileAccent, type MobilePlatform } from '../../../mobile-content';

interface LiveControlsProps {
  accent: MobileAccent;
  dark: boolean;
  onAccent: (accent: MobileAccent) => void;
  onDark: (dark: boolean) => void;
  onPlatform: (platform: MobilePlatform) => void;
  platform: MobilePlatform;
}

const ROW = 'mobile-hero-row rounded-xl bg-primary-soft p-3 dark:bg-white-a05';
const ROW_LABEL = 'text-body-base font-medium';

/** Platform, accent colour and dark mode for the phone, so a visitor can see the same app in each. */
export function LiveControls({
  accent,
  dark,
  onAccent,
  onDark,
  onPlatform,
  platform,
}: LiveControlsProps) {
  return (
    <div className="mobile-hero-card">
      <p className="px-3 pt-3 pb-2 text-body-sm tracking-wider text-neutral-850 uppercase dark:text-neutral-400">
        Live controls
      </p>
      <div className="flex flex-col gap-2">
        <div className={ROW}>
          <p className={cn(ROW_LABEL, 'mb-2.5')}>Platform</p>
          <Segmented
            aria-label="Platform"
            block
            onValueChange={(value) => onPlatform(value as MobilePlatform)}
            value={platform}
          >
            <SegmentedItem value="ios">iOS</SegmentedItem>
            <SegmentedItem value="and">Android</SegmentedItem>
          </Segmented>
        </div>
        <div className={ROW}>
          <p className={cn(ROW_LABEL, 'mb-2.5')}>Accent</p>
          <div aria-label="Accent colour" className="flex gap-3" role="radiogroup">
            {MOBILE_ACCENTS.map((item) => (
              <button
                aria-checked={item.key === accent}
                aria-label={item.label}
                className={cn(
                  'size-6 rounded-full focus-visible:shadow-focus focus-visible:outline-none',
                  item.className,
                  item.key === accent && 'outline-2 outline-offset-3 outline-current',
                )}
                key={item.key}
                onClick={() => onAccent(item.key)}
                role="radio"
                type="button"
              />
            ))}
          </div>
        </div>
        <div className={cn(ROW, 'flex items-center justify-between')}>
          <p className={ROW_LABEL}>Dark mode</p>
          <Switch aria-label="Dark mode" checked={dark} hideLabel onCheckedChange={onDark} />
        </div>
      </div>
    </div>
  );
}
