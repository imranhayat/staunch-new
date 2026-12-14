import { ArrowUpRightIcon } from '@phosphor-icons/react/ArrowUpRight';
import { useRef, useState } from 'react';

import { Example } from '@/features/design-system/components/Showcase';
import {
  BlurSweep,
  CountUp,
  Entrance,
  type EntranceKind,
  GrowIn,
  HoverSlide,
  Lightbox,
} from '@/shared/motion/reveal';
import { Button } from '@/shared/ui/button';

const PHOTO = '/images/landing/team-partner-event.webp';
const KINDS: { delayMs: number; kind: EntranceKind }[] = [
  { delayMs: 0, kind: 'rise' },
  { delayMs: 150, kind: 'drop' },
  { delayMs: 300, kind: 'fade' },
  { delayMs: 450, kind: 'settle' },
];

const CARD_CLASS = 'group relative h-64 w-full max-w-md overflow-hidden rounded-xl';

function ReplayButton({ onClick }: { onClick: () => void }) {
  return (
    <Button onClick={onClick} size="sm" variant="secondary">
      Replay
    </Button>
  );
}

function EntranceDemo() {
  const [run, setRun] = useState(0);

  return (
    <Example
      description="First-paint hero entrances, pure CSS: rise, drop, fade (opacity only) and settle (zoom-out fade). delayMs staggers them."
      title="entrance"
      contentClassName="flex-col items-start"
    >
      <ReplayButton onClick={() => setRun((value) => value + 1)} />
      <div className="grid w-full grid-cols-2 gap-4 overflow-hidden md:grid-cols-4" key={run}>
        {KINDS.map(({ delayMs, kind }) => (
          <Entrance
            className="rounded-lg border border-subtle bg-bg-surface p-6 text-body-sm"
            delayMs={delayMs}
            key={kind}
            kind={kind}
          >
            {kind}
          </Entrance>
        ))}
      </div>
    </Example>
  );
}

function BlurSweepDemo() {
  return (
    <Example
      description="Hover or focus the card: a blur wipes down over the photo with a soft edge. Must be a direct child of an element with the group class."
      title="blur-sweep"
    >
      <div className={CARD_CLASS}>
        <img alt="" className="absolute inset-0 size-full object-cover" src={PHOTO} />
        <BlurSweep className="absolute inset-0 bg-site-hover-scrim backdrop-blur-site-hover" />
      </div>
    </Example>
  );
}

function HoverSlideDemo() {
  return (
    <Example
      description="Hover or focus the card: the heading slides down from above and the round button rises from below. Works inside any ancestor with the group class."
      title="hover-slide"
    >
      <div className={CARD_CLASS}>
        <img alt="" className="absolute inset-0 size-full object-cover" src={PHOTO} />
        <BlurSweep className="absolute inset-0 bg-site-hover-scrim backdrop-blur-site-hover" />
        <HoverSlide className="absolute inset-x-0 top-0 p-6" from="top">
          <h4 className="font-site-heading text-site-heading-md text-fg-inverse">Meet the team</h4>
        </HoverSlide>
        <HoverSlide className="absolute right-6 bottom-6" from="bottom">
          <button
            aria-label="Open the team page"
            className="flex size-12 cursor-pointer items-center justify-center rounded-full bg-site-brand text-fg-inverse"
            type="button"
          >
            <ArrowUpRightIcon size={20} weight="bold" />
          </button>
        </HoverSlide>
      </div>
    </Example>
  );
}

function GrowInDemo() {
  const [run, setRun] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);

  return (
    <Example
      description="Scroll it into view: the blob grows and fades in once. Set the transform origin with an origin-* class. Replay remounts it."
      title="grow-in"
      contentClassName="flex-col items-start"
    >
      <ReplayButton onClick={() => setRun((value) => value + 1)} />
      <div
        className="relative h-48 w-full overflow-hidden rounded-xl border border-subtle bg-bg-surface"
        key={run}
        ref={panelRef}
      >
        <GrowIn
          amount={0.3}
          className="absolute -bottom-24 left-1/2 size-72 origin-bottom -translate-x-1/2 rounded-full bg-site-brand blur-3xl"
          duration={1.6}
          from={{ opacity: 0, scale: 0.4 }}
          once
          to={{ opacity: 0.7, scale: 1 }}
          watch={panelRef}
        />
      </div>
    </Example>
  );
}

function CountUpDemo() {
  const [run, setRun] = useState(0);

  return (
    <Example
      description="Counts from 0 to its value whenever it scrolls into view, and again every repeatEvery seconds (last one here); shows the final value under reduced motion. Prefix and suffix wrap the number. Replay remounts it."
      title="count-up"
      contentClassName="flex-col items-start"
    >
      <ReplayButton onClick={() => setRun((value) => value + 1)} />
      <div className="flex flex-wrap gap-10 font-mono text-5xl font-medium" key={run}>
        <CountUp to={15} />
        <CountUp prefix="$" suffix="M" to={50} />
        <CountUp repeatEvery={7} suffix="K" to={100} />
      </div>
    </Example>
  );
}

function LightboxDemo() {
  const [open, setOpen] = useState(false);

  return (
    <Example
      description="Opens a full-screen viewer in a portal: Escape, the backdrop or the close button closes it, scroll is locked and focus returns to this button."
      title="lightbox"
    >
      <Button onClick={() => setOpen(true)} size="md" variant="secondary">
        Open lightbox
      </Button>
      <Lightbox
        closeLabel="Close the viewer"
        label="Team photo"
        onClose={() => setOpen(false)}
        open={open}
      >
        <img alt="The team together" className="aspect-video w-full object-cover" src={PHOTO} />
      </Lightbox>
    </Example>
  );
}

export function MotionRevealFx() {
  return (
    <div className="space-y-8" data-site="staunch">
      <EntranceDemo />
      <BlurSweepDemo />
      <HoverSlideDemo />
      <GrowInDemo />
      <CountUpDemo />
      <LightboxDemo />
    </div>
  );
}
