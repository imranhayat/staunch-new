import { PathLight } from '@/shared/motion/loop';
import { SiteIcon, UI_ICONS } from '@/shared/site';

import { PROPTECH_CARDS } from '../../industry-content';
import { DiagramNode } from './DiagramNode';
import { GlassCard } from './GlassCard';

const LINE =
  'fill-none stroke-white-a40 stroke-2 transition-colors duration-300 ease-out group-hover/diagram:stroke-white-a75';

/** Light routes: each starts under the Feature chip and ends at one node. */
const FLOWS = [
  'M151.5 60V164H57.5Q47.5 164 47.5 174V228',
  'M151.5 60V228',
  'M151.5 60V164H244.5Q254.5 164 254.5 174V228',
];

export function ProptechNetworkCard() {
  return (
    <GlassCard className="h-160 lg:h-187" innerClassName="bg-neutral-1900">
      <img
        alt=""
        aria-hidden
        className="absolute inset-0 -z-20 size-full max-w-none object-cover lg:inset-auto lg:-top-14 lg:-left-9 lg:h-222 lg:w-[max(--spacing(125),calc(100%+--spacing(9)))]"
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
      <h3 className="absolute top-11 left-10 w-83 max-w-[calc(100%---spacing(20))] max-md:top-8 max-md:left-6 text-h4 font-medium text-white">
        {PROPTECH_CARDS.network}
      </h3>
      <div
        aria-hidden
        className="group/diagram absolute top-76 left-1/2 h-79 w-75 origin-top -translate-x-1/2 max-sm:scale-[0.85]"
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
          className="absolute top-0 left-21"
          icon={<SiteIcon icon={UI_ICONS.starFallMinimalistic2} />}
          label="Feature"
          variant="chip"
        />
        <DiagramNode
          className="absolute top-57 left-0"
          icon={<SiteIcon icon={UI_ICONS.homeSmile} />}
          label="Tenant"
        />
        <DiagramNode
          className="absolute top-57 left-27"
          icon={<SiteIcon icon={UI_ICONS.buildings} />}
          label="Agent"
        />
        <DiagramNode
          className="absolute top-57 left-52"
          icon={<SiteIcon icon={UI_ICONS.cardholder} />}
          label="Owner"
        />
      </div>
    </GlassCard>
  );
}
