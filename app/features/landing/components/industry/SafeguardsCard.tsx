import { cn } from '@/shared/lib/utils';
import { type SiteAsset, SiteIcon, UI_ICONS } from '@/shared/site';

import { SAFEGUARDS } from '../../industry-content';
import { RimCard } from './RimCard';

const PILL_ICONS: Record<(typeof SAFEGUARDS.pills)[number]['icon'], SiteAsset> = {
  audit: UI_ICONS.fileSearch,
  baas: UI_ICONS.handStars,
  hipaa: UI_ICONS.shieldCheck,
  lock: UI_ICONS.lockKeyhole,
  role: UI_ICONS.userCheck,
  shield: UI_ICONS.shield,
  sign: UI_ICONS.documentAdd,
};

const PILL_SIZE_CLASS = {
  lg: 'h-11 w-[210px] gap-3 px-4 text-sm/5 shadow-site-pill-lg [&_svg]:size-7',
  md: 'h-[42.4px] w-[189px] gap-[10.8px] px-[14.4px] text-xs/[18px] [&_svg]:size-7',
  sm: 'h-[38.8px] w-[168px] gap-[9.6px] px-[12.8px] text-xs/4 [&_svg]:size-[26px]',
  xs: 'h-[33.2px] w-[147px] gap-[8.4px] px-[11.2px] text-xs/[14px] [&_svg]:size-[22px]',
} as const;

export function SafeguardsCard() {
  return (
    <RimCard className="lg:h-[380px]" innerClassName="bg-site-card-dark">
      <img
        alt=""
        aria-hidden
        className="absolute inset-0 size-full object-cover lg:inset-auto lg:top-[-200px] lg:left-0 lg:size-auto lg:max-w-none"
        height={770}
        loading="lazy"
        src="/images/landing/health-safeguards-bg.webp"
        width={736}
      />
      <div className="relative flex h-full flex-col items-start justify-between gap-8 px-6 py-8 sm:flex-row sm:items-center sm:py-0 sm:pr-[50px] sm:pl-[51px]">
        <h3 className="font-site-heading text-site-display-sm font-medium text-fg-inverse">
          {SAFEGUARDS.title.map((line) => (
            <span className="block" key={line}>
              {line}
            </span>
          ))}
        </h3>
        <ul
          aria-label="Safeguards"
          className="flex w-[210px] max-w-full flex-col items-center gap-1.5"
        >
          {SAFEGUARDS.pills.map((pill) => {
            const pillIcon = PILL_ICONS[pill.icon];

            return (
              <li
                className={cn(
                  'flex max-w-full items-center rounded-full bg-site-pill-fill font-medium whitespace-nowrap text-fg-inverse shadow-site-pill inset-shadow-site-glass backdrop-blur-site-sm',
                  PILL_SIZE_CLASS[pill.size],
                )}
                key={pill.label}
              >
                <SiteIcon icon={pillIcon} />
                <span>{pill.label}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </RimCard>
  );
}
