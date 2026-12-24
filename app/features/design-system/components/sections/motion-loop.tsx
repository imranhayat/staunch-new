import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { CircleTicker, Marquee } from '@/shared/motion/loop';

import { MotionLoopCycle } from './motion-loop-cycle';
import { MotionLoopFx } from './motion-loop-fx';
import { MotionLoopOrbit } from './motion-loop-orbit';

const MARQUEE_ITEMS = [
  { src: '/images/landing/logo-homebldr.png', alt: 'HomeBldr' },
  { src: '/images/landing/avatar-man.webp', alt: 'Portrait of a client' },
  { src: '/images/landing/avatar-orion.webp', alt: 'Portrait of Orion' },
  { src: '/images/landing/avatar-william.webp', alt: 'Portrait of William' },
  { src: '/images/landing/avatar-young.webp', alt: 'Portrait of a young client' },
];

const TICKER_ITEMS = [
  { src: '/images/landing/case-bliv-bg.webp', alt: 'Bliv case study' },
  { src: '/images/landing/case-homebldr-bg.webp', alt: 'HomeBldr case study' },
  { src: '/images/landing/case-instashowing-bg.webp', alt: 'Instashowing case study' },
  { src: '/images/landing/case-saferhealth-bg.webp', alt: 'SaferHealth case study' },
  { src: '/images/landing/case-scholarden-bg.webp', alt: 'Scholarden case study' },
  { src: '/images/landing/case-sonarrx-bg.webp', alt: 'SonarRx case study' },
  { src: '/images/landing/team-bliv-wall.webp', alt: 'Bliv team' },
  { src: '/images/landing/team-career-fair-booth.webp', alt: 'Team at a booth' },
  { src: '/images/landing/team-lecture-hall.webp', alt: 'Team in a lecture hall' },
  { src: '/images/landing/team-payoneer-stage.webp', alt: 'Team at an event stage' },
];

function MarqueeItems() {
  return MARQUEE_ITEMS.map((item) => (
    <li className="shrink-0" key={item.src}>
      <img
        alt={item.alt}
        className="h-14 w-auto rounded-lg object-cover"
        height={56}
        loading="lazy"
        src={item.src}
        width={56}
      />
    </li>
  ));
}

export function MotionLoopSection() {
  return (
    <ComponentSection
      description="Endless loops driven by motion (no CSS keyframes). They pause off-screen and in a hidden tab, and stand still under reduced motion."
      id="motion-loop"
      title="Motion library: loops"
    >
      <Example
        description="Props: durationSeconds, gapPx, reverse, pauseOnHover, className. Children are <li> items."
        title="marquee"
      >
        <div className="flex w-full flex-col gap-4 rounded-lg bg-black py-6">
          <Marquee durationSeconds={20} gapPx={16}>
            {MarqueeItems()}
          </Marquee>
          <Marquee durationSeconds={28} gapPx={16} pauseOnHover reverse>
            {MarqueeItems()}
          </Marquee>
        </div>
      </Example>

      <Example
        description="Props: items or arms, durationSeconds, tileWidth, tileHeight, wheelSize, fadeBottom, className, wheelClassName."
        title="circle-ticker"
      >
        <CircleTicker
          className="h-90 rounded-lg"
          durationSeconds={60}
          items={TICKER_ITEMS}
          tileHeight={100}
          tileWidth={80}
          wheelClassName="top-10"
          wheelSize={820}
        />
      </Example>

      <MotionLoopFx />
      <MotionLoopCycle />
      <MotionLoopOrbit />
    </ComponentSection>
  );
}
