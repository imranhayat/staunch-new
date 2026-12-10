import { BuildingsIcon } from '@phosphor-icons/react/Buildings';
import { CardholderIcon } from '@phosphor-icons/react/Cardholder';
import { HouseSimpleIcon } from '@phosphor-icons/react/HouseSimple';
import { ShootingStarIcon } from '@phosphor-icons/react/ShootingStar';

import { PROPTECH_CARDS } from '../../industry-content';
import { DiagramNode } from './DiagramNode';
import { GlassCard } from './GlassCard';

const LINE =
  'fill-none stroke-site-diagram-line stroke-2 transition-colors duration-300 ease-out group-hover/diagram:stroke-site-diagram-line-hover';

export function ProptechNetworkCard() {
  return (
    <GlassCard className="h-[749px]" innerClassName="bg-site-card-inner-dark">
      <img
        alt=""
        aria-hidden
        className="absolute top-[-54px] left-[-34px] -z-20 h-[886px] w-[499px] max-w-none"
        height={1308}
        loading="lazy"
        src="/images/landing/prop-network-bg.webp"
        width={736}
      />
      <img
        alt=""
        aria-hidden
        className="absolute inset-0 -z-10 size-full opacity-70"
        height={1478}
        loading="lazy"
        src="/images/landing/prop-lattice.webp"
        width={930}
      />
      <h3 className="absolute top-[43px] left-10 w-[330px] max-w-[calc(100%-80px)] font-site-heading text-site-heading-lg font-medium text-fg-inverse">
        {PROPTECH_CARDS.network}
      </h3>
      <div
        aria-hidden
        className="group/diagram absolute top-[304px] left-1/2 h-[316px] w-[301px] origin-top -translate-x-1/2 max-sm:scale-[0.85]"
      >
        <svg className="absolute inset-0 size-full" fill="none" viewBox="0 0 301 316">
          <path className={LINE} d="M151.5 60V228" />
          <path
            className={LINE}
            d="M151.5 164H57.5Q47.5 164 47.5 174V228"
            strokeDasharray="2 4"
            strokeLinecap="round"
          />
          <path className={LINE} d="M151.5 164H244.5Q254.5 164 254.5 174V228" />
        </svg>
        <DiagramNode
          className="absolute top-0 left-[84px]"
          icon={<ShootingStarIcon weight="duotone" />}
          label="Feature"
          variant="chip"
        />
        <DiagramNode
          className="absolute top-[228px] left-0"
          icon={<HouseSimpleIcon weight="duotone" />}
          label="Tenant"
        />
        <DiagramNode
          className="absolute top-[228px] left-[107px]"
          icon={<BuildingsIcon weight="duotone" />}
          label="Agent"
        />
        <DiagramNode
          className="absolute top-[228px] left-[208px]"
          icon={<CardholderIcon weight="duotone" />}
          label="Owner"
        />
      </div>
    </GlassCard>
  );
}
