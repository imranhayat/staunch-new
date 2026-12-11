import { PathLight } from '@/shared/motion/loop';
import { SiteIcon, UI_ICONS } from '@/shared/site';

import { PROPTECH_CARDS } from '../../industry-content';
import { DiagramNode } from './DiagramNode';
import { GlassCard } from './GlassCard';

const LINE =
  'fill-none stroke-site-diagram-line stroke-2 transition-colors duration-300 ease-out group-hover/diagram:stroke-site-diagram-line-hover';

/** Light routes: each starts under the Feature chip and ends at one node. */
const FLOWS = [
  'M151.5 60V164H57.5Q47.5 164 47.5 174V228',
  'M151.5 60V228',
  'M151.5 60V164H244.5Q254.5 164 254.5 174V228',
];

export function ProptechNetworkCard() {
  return (
    <GlassCard className="h-[640px] lg:h-[749px]" innerClassName="bg-site-card-inner-dark">
      <img
        alt=""
        aria-hidden
        className="absolute inset-0 -z-20 size-full max-w-none object-cover lg:inset-auto lg:top-[-54px] lg:left-[-34px] lg:h-[886px] lg:w-[499px]"
        height={1308}
        loading="lazy"
        src="/images/landing/prop-network-bg.webp"
        width={736}
      />
      <img
        alt=""
        aria-hidden
        className="absolute inset-0 -z-10 size-full object-cover opacity-70"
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
          {FLOWS.map((flow, index) => (
            <PathLight d={flow} delay={index * 0.8} key={flow} />
          ))}
        </svg>
        <DiagramNode
          className="absolute top-0 left-[84px]"
          icon={<SiteIcon icon={UI_ICONS.starFallMinimalistic2} />}
          label="Feature"
          variant="chip"
        />
        <DiagramNode
          className="absolute top-[228px] left-0"
          icon={<SiteIcon icon={UI_ICONS.homeSmile} />}
          label="Tenant"
        />
        <DiagramNode
          className="absolute top-[228px] left-[107px]"
          icon={<SiteIcon icon={UI_ICONS.buildings} />}
          label="Agent"
        />
        <DiagramNode
          className="absolute top-[228px] left-[208px]"
          icon={<SiteIcon icon={UI_ICONS.cardholder} />}
          label="Owner"
        />
      </div>
    </GlassCard>
  );
}
