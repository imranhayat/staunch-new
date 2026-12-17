import { useCallback, useRef, useState } from 'react';

import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { useMediaQuery } from '@/shared/motion/hooks';
import {
  FanCarousel,
  FloatTile,
  ScaleSlideshow,
  TickDial,
  useAutoplayInterval,
  VideoLoop,
} from '@/shared/motion/media';
import { Button } from '@/shared/ui/button';

function MediaQueryReadout() {
  const narrow = useMediaQuery('(max-width: 700px)');
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  return (
    <p className="m-0 text-body-sm text-fg-default">
      Viewport is {narrow ? 'narrow (700px or less)' : 'wide (over 700px)'}; reduced motion is{' '}
      {reduced ? 'on' : 'off'}.
    </p>
  );
}

const BASE = '/images/landing';

const HERO_SLIDES = [
  { src: `${BASE}/case-instashowing-bg.webp`, alt: 'Listings dashboard', width: 1672, height: 941 },
  {
    src: `${BASE}/case-bliv-bg.webp`,
    alt: 'Patient management dashboard',
    width: 1671,
    height: 941,
  },
  {
    src: `${BASE}/case-saferhealth-bg.webp`,
    alt: 'Health safety dashboard',
    width: 2400,
    height: 1350,
  },
  {
    src: `${BASE}/case-sonarrx-bg.webp`,
    alt: 'Pharmacy operations dashboard',
    width: 1586,
    height: 992,
  },
  { src: `${BASE}/case-scholarden-bg.webp`, alt: 'Learning dashboard', width: 1586, height: 992 },
];

const INLINE_SLIDES = [
  { src: `${BASE}/team-bliv-wall.webp`, alt: 'Team portrait' },
  { src: `${BASE}/team-partner-event.webp`, alt: 'Team group photo' },
  { src: `${BASE}/team-partner-trio.webp`, alt: 'Team with partners' },
  { src: `${BASE}/team-clinic-skeleton.webp`, alt: 'Team with a skeleton model' },
];

const FAN_IMAGES = [
  { src: `${BASE}/team-bliv-wall.webp`, alt: 'Team portrait one' },
  { src: `${BASE}/team-partner-trio.webp`, alt: 'Team portrait two' },
  { src: `${BASE}/team-partner-event.webp`, alt: 'Team portrait three' },
  { src: `${BASE}/team-repair-pricer-event.webp`, alt: 'Team portrait four' },
  { src: `${BASE}/team-clinic-skeleton.webp`, alt: 'Team portrait five' },
];

const TILE_IMAGES = [
  { src: `${BASE}/team-career-fair-booth.webp`, alt: 'Booth' },
  { src: `${BASE}/team-lecture-hall.webp`, alt: 'Lecture hall' },
  { src: `${BASE}/team-payoneer-stage.webp`, alt: 'Event stage' },
];

function AutoplayTicker() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [ticks, setTicks] = useState(0);
  const onTick = useCallback(() => setTicks((count) => count + 1), []);

  useAutoplayInterval(onTick, { intervalMs: 1000, startDelayMs: 500, rootRef });

  return (
    <div ref={rootRef} className="rounded-lg bg-black px-6 py-4 font-label text-neutral-300">
      ticks: {ticks}
    </div>
  );
}

function TickDialDemo() {
  const [position, setPosition] = useState(8);

  return (
    <>
      <div className="w-full max-w-md text-fg-default [--tick-dial-active:var(--color-primary)]">
        <TickDial className="block h-auto w-full" position={position} />
      </div>
      <div className="flex gap-2">
        <Button
          onClick={() => setPosition((value) => Math.max(0, value - 4))}
          size="sm"
          variant="secondary"
        >
          Back
        </Button>
        <Button onClick={() => setPosition((value) => value + 4)} size="sm" variant="secondary">
          Forward
        </Button>
      </div>
    </>
  );
}

export function MotionMediaSection() {
  const [slide, setSlide] = useState(0);

  return (
    <ComponentSection
      id="motion-media"
      title="Motion: media"
      description="Slideshows, fanned cards and in-view tiles. Every item honours reduced motion, and the autoplay ones pause off-screen and in a hidden tab."
    >
      <Example
        title="scale-slideshow"
        description="Full-width hero carousel. Starts after the first two images decode and the start delay passes."
        contentClassName="block"
      >
        <div className="rounded-2xl bg-black p-4">
          <ScaleSlideshow
            slides={HERO_SLIDES}
            className="mx-auto w-full max-w-3xl"
            onSlideChange={setSlide}
            pauseOnHover
          />
          <p className="mt-3 text-center font-label text-neutral-300">
            slide {slide + 1} of {HERO_SLIDES.length}, pauses on hover
          </p>
        </div>
      </Example>

      <Example
        title="scale-slideshow (inline slot in a headline)"
        description="Same component sized by className, with no aspect ratio, sitting inside running text."
      >
        <h3 className="font-display text-4xl leading-tight text-neutral-2200">
          We build{' '}
          <ScaleSlideshow
            slides={INLINE_SLIDES}
            aspectClassName=""
            roundedClassName="rounded-sm"
            className="inline-block h-10 w-20 shrink-0 align-middle"
            waitForImages={false}
            startDelayMs={800}
          />{' '}
          products people love
        </h3>
      </Example>

      <Example
        title="fan-carousel"
        description="Hover a card on desktop (768px and up) for the captured layout, or below 768px for the formula fan. Tap toggles on touch."
        contentClassName="block overflow-x-hidden"
      >
        <FanCarousel images={FAN_IMAGES} />
      </Example>

      <Example title="float-tile" description="Scroll it in and out of view, then hover.">
        <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-3">
          {TILE_IMAGES.map((image) => (
            <FloatTile key={image.src} className="aspect-4/3 overflow-hidden rounded-2xl">
              <img src={image.src} alt={image.alt} className="size-full object-cover" />
            </FloatTile>
          ))}
        </div>
      </Example>

      <Example
        title="tick-dial"
        description="Props: position, count, startAngle, stepAngle, radius, length, activeLength, spring. The highlighted tick glides to a new position on a spring; reduced motion jumps. Colour comes from currentColor, the highlight from --tick-dial-active."
        contentClassName="flex-col items-center"
      >
        <TickDialDemo />
      </Example>

      <Example
        title="use-autoplay-interval"
        description="Counter driven by the hook: waits 500ms after load, then ticks every second only while visible."
      >
        <AutoplayTicker />
      </Example>

      <Example
        title="use-media-query"
        description="Hook: useMediaQuery(query) is true while the query matches and false on the server. Resize the window to watch it change."
      >
        <MediaQueryReadout />
      </Example>

      <Example
        title="video-loop"
        description="Muted looping background video that plays only while on screen; the poster shows while it loads and under reduced motion. Fills its positioned parent."
      >
        <div className="relative h-64 w-full overflow-hidden rounded-xl">
          <VideoLoop
            className="object-cover"
            poster="/images/landing/footer-bg.webp"
            src="/videos/landing/footer-sphere.mp4"
          />
        </div>
      </Example>
    </ComponentSection>
  );
}
