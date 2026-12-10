import { FileMagnifyingGlassIcon } from '@phosphor-icons/react/FileMagnifyingGlass';
import { HandHeartIcon } from '@phosphor-icons/react/HandHeart';
import type { Icon } from '@phosphor-icons/react/lib';
import { LockIcon } from '@phosphor-icons/react/Lock';
import { NotePencilIcon } from '@phosphor-icons/react/NotePencil';
import { ShieldCheckIcon } from '@phosphor-icons/react/ShieldCheck';
import { StethoscopeIcon } from '@phosphor-icons/react/Stethoscope';
import { UserCheckIcon } from '@phosphor-icons/react/UserCheck';

import { cn } from '@/shared/lib/utils';

import { SAFEGUARDS } from '../../industry-content';
import { RimCard } from './RimCard';

const PILL_ICONS: Record<(typeof SAFEGUARDS.pills)[number]['icon'], Icon> = {
  audit: FileMagnifyingGlassIcon,
  baas: HandHeartIcon,
  hipaa: StethoscopeIcon,
  lock: LockIcon,
  role: UserCheckIcon,
  shield: ShieldCheckIcon,
  sign: NotePencilIcon,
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
        className="absolute top-[-330px] left-0 max-w-none"
        height={1030}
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
            const PillIcon = PILL_ICONS[pill.icon];

            return (
              <li
                className={cn(
                  'flex max-w-full items-center rounded-full bg-site-pill-fill font-medium whitespace-nowrap text-fg-inverse shadow-site-pill inset-shadow-site-glass backdrop-blur-site-sm',
                  PILL_SIZE_CLASS[pill.size],
                )}
                key={pill.label}
              >
                <PillIcon aria-hidden className="shrink-0 text-fg-inverse" weight="fill" />
                <span>{pill.label}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </RimCard>
  );
}
