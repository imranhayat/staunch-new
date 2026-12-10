import { ChatCircleDotsIcon } from '@phosphor-icons/react/ChatCircleDots';
import { DevicesIcon } from '@phosphor-icons/react/Devices';
import { EnvelopeIcon } from '@phosphor-icons/react/Envelope';
import { GearSixIcon } from '@phosphor-icons/react/GearSix';
import type { Icon } from '@phosphor-icons/react/lib';
import { WaveformIcon } from '@phosphor-icons/react/Waveform';

import { HEALTHTECH_CARDS } from '../../industry-content';
import { LotusMark } from './LotusMark';
import { RimCard } from './RimCard';

const TILES: { icon: Icon; left: number; top: number }[] = [
  { icon: ChatCircleDotsIcon, left: 0, top: 48 },
  { icon: EnvelopeIcon, left: 60, top: 24 },
  { icon: GearSixIcon, left: 120, top: 0 },
  { icon: DevicesIcon, left: 180, top: 24 },
  { icon: WaveformIcon, left: 240, top: 48 },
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
      <img
        alt=""
        aria-hidden
        className="absolute top-0 left-[-17px] h-[621px] w-[497px] max-w-none"
        height={900}
        loading="lazy"
        src="/images/landing/health-network-glow.webp"
        width={720}
      />
      <img
        alt=""
        aria-hidden
        className="absolute top-0 left-0 h-[602px] w-[469px] max-w-none opacity-60"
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
        {TILES.map(({ icon: TileIcon, left, top }) => (
          <span
            className="absolute flex size-12 items-center justify-center rounded-2xl bg-site-tile-fill text-fg-inverse shadow-site-tile inset-shadow-site-glass backdrop-blur-site-sm"
            key={left}
            style={{ left, top }}
          >
            <TileIcon className="size-8" weight="fill" />
          </span>
        ))}
        <span className="absolute top-[153px] left-[96px] flex size-24 items-center justify-center rounded-[32px] bg-site-node-fill text-fg-inverse shadow-site-pill inset-shadow-site-glass backdrop-blur-site-md">
          <LotusMark className="h-[46px] w-[62px]" />
        </span>
      </div>
      <h3 className="absolute bottom-10 left-10 max-w-[402px] font-site-heading text-site-heading-md font-semibold text-fg-inverse">
        {HEALTHTECH_CARDS.network}
      </h3>
    </RimCard>
  );
}
