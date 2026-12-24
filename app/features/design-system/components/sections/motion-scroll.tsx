import { useRef, useState } from 'react';
import { Link } from 'react-router';

import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import {
  CardDeal,
  HorizontalScroll,
  RecedeStack,
  ScrollStage3D,
  SmoothScroll,
  useLenis,
} from '@/shared/motion/scroll';
import { Button } from '@/shared/ui/button';

/** Sticky effects need the window to scroll, so these examples opt out of the clipping frame. */
const OPEN_FRAME = 'overflow-visible';

const CARD_IMAGES = [
  { id: 'bliv', src: '/images/landing/case-bliv-bg.webp', alt: 'Bliv case study' },
  { id: 'homebldr', src: '/images/landing/case-homebldr-bg.webp', alt: 'HomeBldr case study' },
  { id: 'sonarrx', src: '/images/landing/case-sonarrx-bg.webp', alt: 'SonarRx case study' },
];

const RECEDE_CARDS = [
  { id: 'brand', surface: 'bg-primary text-fg-inverse', title: 'Discover' },
  { id: 'dark', surface: 'bg-black text-neutral-300', title: 'Design' },
  { id: 'light', surface: 'bg-white text-neutral-2200', title: 'Deliver' },
];

const RECEDE_ITEMS = RECEDE_CARDS.map(({ id, surface, title }) => ({
  id,
  content: (
    <div className={`flex h-80 items-center justify-center rounded-xl p-8 ${surface}`}>
      <h4 className="font-display text-heading-lg">{title}</h4>
    </div>
  ),
}));

const DEAL_ITEMS = ['Discover', 'Design', 'Build', 'Launch'].map((title) => ({
  back: <div className="h-full rounded-3xl bg-primary" />,
  front: (
    <div className="grid h-full place-items-center rounded-3xl border border-subtle bg-bg-surface font-display text-heading-md text-fg-default">
      {title}
    </div>
  ),
  id: title,
}));

const TRACK_ITEMS = [
  ...CARD_IMAGES,
  {
    id: 'saferhealth',
    src: '/images/landing/case-saferhealth-bg.webp',
    alt: 'SaferHealth case study',
  },
  {
    id: 'scholarden',
    src: '/images/landing/case-scholarden-bg.webp',
    alt: 'Scholarden case study',
  },
  {
    id: 'instashowing',
    src: '/images/landing/case-instashowing-bg.webp',
    alt: 'Instashowing case study',
  },
];

function LenisStatus() {
  const lenis = useLenis();

  return (
    <span className="text-body-sm text-fg-secondary">
      Lenis instance: {lenis ? 'running' : 'not started (it starts after load and idle)'}
    </span>
  );
}

function SmoothScrollDemo() {
  const [on, setOn] = useState(false);
  const toggle = (
    <Button onClick={() => setOn((value) => !value)} size="sm" variant="secondary">
      {on ? 'Turn smooth scroll off' : 'Turn smooth scroll on'}
    </Button>
  );

  if (!on) {
    return toggle;
  }

  return (
    <SmoothScroll>
      <div className="flex flex-wrap items-center gap-4">
        {toggle}
        <LenisStatus />
        <Link className="text-body-sm underline" to="#motion-scroll">
          Eased hash link to the top of this section
        </Link>
      </div>
    </SmoothScroll>
  );
}

export function MotionScrollSection() {
  const stageRef = useRef<HTMLDivElement>(null);

  return (
    <ComponentSection
      description="Scroll-linked effects driven by motion. Under reduced motion each one shows its static end state."
      id="motion-scroll"
      title="Motion library: scroll"
    >
      <Example
        description="Props: items, look (recede or tilt), stickyTop, behind (overrides), veilClassName, className. The covered card leaves as the next slides over it. Needs the window to scroll."
        title="recede-stack"
        contentClassName={OPEN_FRAME}
      >
        <RecedeStack
          className="mx-auto max-w-2xl space-y-15"
          items={RECEDE_ITEMS}
          stickyTop={(index) => 16 + index * 20}
          veilClassName="rounded-xl"
        />
      </Example>

      <Example
        description="Props: items (id, front, back), header, cardClassName, className. On wide screens a 1440 by 1050 stage (scaled down on narrower screens) plays with scroll: cards leave a stack, fan out into a row, turn over one by one, then the header fades up. Below 900px a grid turns each card as it enters view."
        title="card-deal"
        contentClassName={OPEN_FRAME}
      >
        <CardDeal
          cardClassName="rounded-3xl"
          header={
            <h3 className="font-display text-display-md font-medium text-fg-default">
              How we work
            </h3>
          }
          items={DEAL_ITEMS}
        />
      </Example>

      <Example
        description="Same component with look tilt: the covered card shrinks, tilts and fades away as the next slides over it."
        title="recede-stack (tilt)"
        contentClassName={OPEN_FRAME}
      >
        <RecedeStack
          className="mx-auto max-w-2xl space-y-15"
          items={RECEDE_ITEMS}
          look="tilt"
          stickyTop={(index) => 24 + index * 20}
        />
      </Example>

      <Example
        description="Props: children (li items), header, className, panelClassName, trackClassName, gapPx, topOffsetClassName, scrollPadding, scrollSpeedVh. Pins while you scroll; the track moves sideways."
        title="horizontal-scroll"
        contentClassName={OPEN_FRAME}
      >
        <HorizontalScroll
          className="w-full rounded-lg bg-black"
          gapPx={20}
          header={<h3 className="text-center text-neutral-300">Scroll down</h3>}
          scrollPadding={{ startVh: 5, endVh: 5 }}
          scrollSpeedVh={12}
        >
          {TRACK_ITEMS.map((item) => (
            <li className="w-75 shrink-0" key={item.id}>
              <img
                alt={item.alt}
                className="aspect-square w-full rounded-2xl object-cover"
                height={300}
                loading="lazy"
                src={item.src}
                width={300}
              />
            </li>
          ))}
        </HorizontalScroll>
      </Example>

      <Example
        description="Props: scrollTargetRef, children, glowColor, className, stageClassName, enabledBreakpoint. Animates from 768px up; the stage is sticky inside the tall box."
        title="scroll-stage-3d"
        contentClassName={OPEN_FRAME}
      >
        <div className="relative h-[200vh] w-full rounded-lg bg-black" ref={stageRef}>
          <ScrollStage3D scrollTargetRef={stageRef}>
            <img
              alt="Health lungs illustration"
              className="size-full object-contain"
              height={520}
              loading="lazy"
              src="/images/landing/health-lungs.webp"
              width={340}
            />
          </ScrollStage3D>
        </div>
      </Example>

      <Example
        description="Props: children, disabled, duration, hashScrollDuration, scrollToTopOnNavigate. useLenis() returns the instance or null. Not mounted by default: wrap a layout in it. The button mounts it for this page only."
        title="smooth-scroll"
      >
        <SmoothScrollDemo />
      </Example>
    </ComponentSection>
  );
}
