import { SiteIcon, UI_ICONS } from '@/shared/site';

import { EDTECH_CARDS } from '../../industry-content';
import { DiagramNode } from './DiagramNode';
import { GlassCard } from './GlassCard';

const LINE =
  'fill-none stroke-white-a40 stroke-2 transition-colors duration-300 ease-out group-hover/diagram:stroke-white-a75';

export function EdtechLmsCard() {
  const { description, title } = EDTECH_CARDS.courseware;

  return (
    <GlassCard className="1200:h-112" innerClassName="bg-neutral-1900">
      <img
        alt=""
        aria-hidden
        className="absolute inset-0 -z-10 size-full object-cover"
        height={433}
        loading="lazy"
        src="/images/landing/edu-orange-blur.webp"
        width={373}
      />
      <div className="relative flex flex-col px-6 pt-10 pb-8 1200:block 1200:h-full 1200:p-0">
        <div className="flex max-w-66 flex-col gap-3 text-fg-inverse 1200:absolute 1200:top-11 1200:left-11">
          <h3 className="font-display text-heading-xl font-medium">{title}</h3>
          <p className="text-body-lg">{description}</p>
        </div>
        <div
          aria-hidden
          className="group/diagram relative mx-auto mt-8 h-75 w-80 shrink-0 max-sm:360:origin-top max-sm:360:scale-[0.85] max-sm:360:-mb-10 max-360:origin-top-left max-360:scale-[0.72] max-360:-mb-21 1200:absolute 1200:top-13 1200:left-77 1200:mx-0 1200:mt-0"
        >
          <svg className="absolute inset-0 size-full" fill="none" viewBox="0 0 319 301">
            <path className={LINE} d="M116 157.5H227" />
            <path className={LINE} d="M226 47.5H173Q163 47.5 163 57.5V157.5" />
            <path
              className={LINE}
              d="M163 157.5V270Q163 280 173 280H223"
              strokeDasharray="2 4"
              strokeLinecap="round"
            />
          </svg>
          <DiagramNode
            className="absolute top-19 left-14"
            icon={<SiteIcon icon={UI_ICONS.starFallMinimalistic2} />}
            label="LMS System"
            variant="rail"
          />
          <DiagramNode
            className="absolute top-1 left-57"
            icon={<SiteIcon icon={UI_ICONS.cardholder} />}
            label="LTI"
          />
          <DiagramNode
            className="absolute top-29 left-57"
            icon={<SiteIcon icon={UI_ICONS.buildings} />}
            label="Roster"
          />
          <DiagramNode
            className="absolute top-60 left-56"
            icon={<SiteIcon icon={UI_ICONS.homeSmile} />}
            label="Grade"
          />
        </div>
      </div>
    </GlassCard>
  );
}
