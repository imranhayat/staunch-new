import { useRef, useState } from 'react';

import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import {
  HorizontalScroll,
  RecedeStack,
  ScrollStage3D,
  SmoothScroll,
  StackCards,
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

const STACK_ITEMS = CARD_IMAGES.map((image) => ({
  id: image.id,
  content: (
    <img
      alt={image.alt}
      className="size-full rounded-2xl object-cover"
      height={320}
      loading="lazy"
      src={image.src}
      width={640}
    />
  ),
}));

const RECEDE_CARDS = [
  { id: 'brand', surface: 'bg-site-brand text-fg-inverse', title: 'Discover' },
  { id: 'dark', surface: 'bg-site-bg-dark text-site-text-light', title: 'Design' },
  { id: 'light', surface: 'bg-site-bg-light text-site-text-dark', title: 'Deliver' },
];

const RECEDE_ITEMS = RECEDE_CARDS.map(({ id, surface, title }) => ({
  id,
  content: (
    <div className={`flex h-[320px] items-center justify-center rounded-xl p-8 ${surface}`}>
      <h4 className="font-site-heading text-site-heading-md">{title}</h4>
    </div>
  ),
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
        <a className="text-body-sm underline" href="#motion-scroll">
          Eased hash link to the top of this section
        </a>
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
        description="Props: items, stickyTop, spacingClassName, cardHeightClassName, cardClassName, cardBodyClassName, covered, className. StackCard is the single-card wrapper."
        title="stack-cards"
        contentClassName={OPEN_FRAME}
      >
        <StackCards
          cardHeightClassName="h-[320px]"
          className="mx-auto max-w-2xl"
          items={STACK_ITEMS}
          spacingClassName="mb-[60px]"
          stickyTop={(index) => 24 + index * 20}
        />
      </Example>

      <Example
        description="Props: items, stickyTop, behind, veilClassName, className. The covered card shrinks, rises and darkens as the next slides over it. Needs the window to scroll, like stack-cards."
        title="recede-stack"
        contentClassName={OPEN_FRAME}
      >
        <RecedeStack
          className="mx-auto max-w-2xl space-y-[60px]"
          items={RECEDE_ITEMS}
          stickyTop={(index) => 16 + index * 20}
          veilClassName="rounded-xl"
        />
      </Example>

      <Example
        description="Props: children (li items), header, className, panelClassName, trackClassName, gapPx, topOffsetClassName, scrollPadding, scrollSpeedVh. Pins while you scroll; the track moves sideways."
        title="horizontal-scroll"
        contentClassName={OPEN_FRAME}
      >
        <HorizontalScroll
          className="w-full rounded-lg bg-site-bg-dark"
          gapPx={20}
          header={<h3 className="text-center text-site-text-light">Scroll down</h3>}
          scrollPadding={{ startVh: 5, endVh: 5 }}
          scrollSpeedVh={12}
        >
          {TRACK_ITEMS.map((item) => (
            <li className="w-[300px] shrink-0" key={item.id}>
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
        <div className="relative h-[200vh] w-full rounded-lg bg-site-bg-dark" ref={stageRef}>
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
