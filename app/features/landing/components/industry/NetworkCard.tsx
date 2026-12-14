import { BRAND_LOGOS, type SiteAsset, SiteIcon, UI_ICONS } from '@/shared/site';

import { NETWORK_GLOW_MEDIA } from '../../constants';
import { HEALTHTECH_CARDS } from '../../industry-content';
import { BackgroundVideo } from '../BackgroundVideo';
import { RimCard } from './RimCard';

const TILES: { icon: SiteAsset; left: number; top: number }[] = [
  { icon: UI_ICONS.chatRoundDots, left: 0, top: 48 },
  { icon: UI_ICONS.letter, left: 60, top: 24 },
  { icon: UI_ICONS.settings, left: 120, top: 0 },
  { icon: UI_ICONS.monitorSmartphone, left: 180, top: 24 },
  { icon: UI_ICONS.chatSquareCall, left: 240, top: 48 },
];

const LINES = [
  'M24 96V122L66 152V172L96 182',
  'M84 72V106L113 128V157',
  'M144 48V158',
  'M204 72V106L174 128V157',
  'M264 96V122L222 152V172L192 182',
  'M144 249V355.5',
];

export function NetworkCard() {
  return (
    <RimCard className="min-h-[560px] lg:h-[749px]" innerClassName="bg-site-bg-dark">
      <div
        aria-hidden
        className="absolute inset-0 lg:inset-auto lg:top-0 lg:left-[-17px] lg:h-[621px] lg:w-[497px]"
      >
        <BackgroundVideo media={NETWORK_GLOW_MEDIA} preload="none" />
      </div>
      <img
        alt=""
        aria-hidden
        className="absolute inset-0 size-full max-w-none object-cover opacity-60 lg:inset-auto lg:top-0 lg:left-0 lg:h-[602px] lg:w-[469px]"
        height={1204}
        loading="lazy"
        src="/images/landing/health-lattice.webp"
        width={938}
      />
      <div
        aria-hidden
        className="absolute top-[104px] left-1/2 h-[355.5px] w-[288px] -translate-x-1/2"
      >
        <svg className="absolute inset-0 size-full" fill="none" viewBox="0 0 288 355.5">
          <g className="stroke-fg-inverse/40" strokeLinejoin="round" strokeWidth="2">
            {LINES.map((path) => (
              <path d={path} key={path} />
            ))}
          </g>
        </svg>
        {TILES.map(({ icon: tileIcon, left, top }) => (
          <span
            className="absolute flex size-12 items-center justify-center rounded-lg bg-site-tile-fill text-fg-inverse shadow-site-tile inset-shadow-site-glass backdrop-blur-site-sm"
            key={left}
            style={{ left, top }}
          >
            <SiteIcon icon={tileIcon} />
          </span>
        ))}
        <img
          alt=""
          className="absolute top-[153px] left-[96px] size-24 max-w-none rounded-3xl shadow-site-pill"
          height={96}
          src={BRAND_LOGOS.staunchIconDark.src}
          width={96}
        />
      </div>
      <h3 className="absolute bottom-10 left-10 max-w-[402px] font-site-heading text-site-heading-md font-semibold text-fg-inverse">
        {HEALTHTECH_CARDS.network}
      </h3>
    </RimCard>
  );
}
