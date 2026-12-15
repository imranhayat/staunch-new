import { SlotCycle, type SlotCycleSlot } from '@/shared/motion/loop';
import { type SiteAsset, SiteIcon, UI_ICONS } from '@/shared/site';

import { SAFEGUARDS } from '../../industry-content';
import { RimCard } from './RimCard';

const PILL_ICONS: Record<(typeof SAFEGUARDS.pills)[number]['icon'], SiteAsset> = {
  audit: UI_ICONS.fileSearch,
  baas: UI_ICONS.handStars,
  hipaa: UI_ICONS.hipaa,
  lock: UI_ICONS.lockKeyhole,
  role: UI_ICONS.userCheck,
  shield: UI_ICONS.shield,
  sign: UI_ICONS.documentAdd,
};

const PILL_SIZE_CLASS = {
  lg: 'h-11 w-53 gap-3 px-4 text-body-base/5 shadow-halo [&_svg]:size-7',
  md: 'h-hit-min w-47 gap-2.5 px-3.5 text-body-sm/4.5 [&_svg]:size-7',
  sm: 'h-control-md w-42 gap-2.5 px-3 text-body-sm/4 [&_svg]:size-icon-lg',
  xs: 'h-control-sm w-37 gap-2 px-3 text-body-sm/3.5 [&_svg]:size-icon-lg',
} as const;

/** Slots top to bottom: the middle one is the prominent pill, the rest fade and shrink away from it. */
const SLOT_SIZES = ['xs', 'sm', 'md', 'lg', 'md', 'sm', 'xs'] as const;
const SLOT_HEIGHT = { lg: 44, md: 42.4, sm: 38.8, xs: 33.2 } as const;
const SLOT_OPACITY = { lg: 1, md: 0.85, sm: 0.65, xs: 0.45 } as const;
const SLOTS: SlotCycleSlot[] = SLOT_SIZES.map((size) => ({
  className: PILL_SIZE_CLASS[size],
  height: SLOT_HEIGHT[size],
  opacity: SLOT_OPACITY[size],
}));
const PROMINENT_SLOT = SLOT_SIZES.indexOf('lg');

export function SafeguardsCard() {
  return (
    <RimCard className="lg:h-95" innerClassName="bg-neutral-1600">
      <img
        alt=""
        aria-hidden
        className="absolute inset-0 size-full object-cover lg:inset-auto lg:-top-50 lg:left-0 lg:size-auto lg:max-w-none"
        height={770}
        loading="lazy"
        src="/images/landing/health-safeguards-bg.webp"
        width={736}
      />
      <div className="relative flex h-full flex-col items-start justify-between gap-8 px-6 py-8 sm:flex-row sm:items-center sm:py-0 sm:pr-13 sm:pl-13">
        <h3 className="font-display text-display-md font-medium text-fg-inverse">
          {SAFEGUARDS.title.map((line) => (
            <span className="block" key={line}>
              {line}
            </span>
          ))}
        </h3>
        <SlotCycle
          className="w-53 max-w-full shrink-0"
          currentSlot={PROMINENT_SLOT}
          getKey={(pill) => pill.label}
          itemClassName="flex max-w-full items-center rounded-full bg-black-a20 font-medium whitespace-nowrap text-fg-inverse shadow-float inset-shadow-glass backdrop-blur-md"
          items={SAFEGUARDS.pills}
          label="Safeguards"
          renderItem={(pill) => (
            <>
              <SiteIcon icon={PILL_ICONS[pill.icon]} />
              <span>{pill.label}</span>
            </>
          )}
          slots={SLOTS}
        />
      </div>
    </RimCard>
  );
}
