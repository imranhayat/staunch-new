import { BuildingsIcon } from '@phosphor-icons/react/Buildings';
import { CardholderIcon } from '@phosphor-icons/react/Cardholder';
import { HouseSimpleIcon } from '@phosphor-icons/react/HouseSimple';
import { ShootingStarIcon } from '@phosphor-icons/react/ShootingStar';

import { EDTECH_CARDS } from '../../industry-content';
import { DiagramNode } from './DiagramNode';
import { GlassCard } from './GlassCard';

const LINE =
  'fill-none stroke-site-diagram-line stroke-2 transition-colors duration-300 ease-out group-hover/diagram:stroke-site-diagram-line-hover';

export function EdtechLmsCard() {
  const { description, title } = EDTECH_CARDS.courseware;

  return (
    <GlassCard className="min-[1200px]:h-[447px]" innerClassName="bg-site-card-inner-dark">
      <img
        alt=""
        aria-hidden
        className="absolute inset-0 -z-10 size-full object-cover"
        height={433}
        loading="lazy"
        src="/images/landing/edu-orange-blur.webp"
        width={373}
      />
      <div className="relative flex flex-col px-6 pt-10 pb-8 min-[1200px]:block min-[1200px]:h-full min-[1200px]:p-0">
        <div className="flex max-w-[262px] flex-col gap-3 text-fg-inverse min-[1200px]:absolute min-[1200px]:top-[43px] min-[1200px]:left-11">
          <h3 className="font-site-heading text-site-heading-lg font-medium">{title}</h3>
          <p className="text-site-label">{description}</p>
        </div>
        <div
          aria-hidden
          className="group/diagram relative mx-auto mt-8 h-[301px] w-[319px] shrink-0 max-sm:origin-top max-sm:scale-[0.85] max-sm:-mb-10 min-[1200px]:absolute min-[1200px]:top-[50px] min-[1200px]:left-[307px] min-[1200px]:mx-0 min-[1200px]:mt-0"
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
            className="absolute top-[74px] left-[56px]"
            icon={<ShootingStarIcon weight="duotone" />}
            label="LMS System"
            variant="rail"
          />
          <DiagramNode
            className="absolute top-[3px] left-[226px]"
            icon={<CardholderIcon weight="duotone" />}
            label="LTI"
          />
          <DiagramNode
            className="absolute top-[117px] left-[227px]"
            icon={<BuildingsIcon weight="duotone" />}
            label="Roster"
          />
          <DiagramNode
            className="absolute top-[239px] left-[223px]"
            icon={<HouseSimpleIcon weight="duotone" />}
            label="Grade"
          />
        </div>
      </div>
    </GlassCard>
  );
}
