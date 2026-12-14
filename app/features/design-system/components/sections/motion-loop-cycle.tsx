import { useRef } from 'react';

import { Example } from '@/features/design-system/components/Showcase';
import {
  SlotCycle,
  type SlotCycleSlot,
  useDragMarquee,
  useReplayCounter,
} from '@/shared/motion/loop';
import { Button } from '@/shared/ui/button';

const STEPS = ['Discovery', 'Design', 'Prototype', 'Build', 'Launch'] as const;

const SLOTS: SlotCycleSlot[] = [
  { className: 'w-[150px]', height: 30, opacity: 0.45 },
  { className: 'w-[180px]', height: 36, opacity: 0.7 },
  { className: 'w-[210px]', height: 44, opacity: 1 },
  { className: 'w-[180px]', height: 36, opacity: 0.7 },
  { className: 'w-[150px]', height: 30, opacity: 0.45 },
];

const TILES = [
  'bg-site-brand',
  'bg-site-brand-lighter',
  'bg-site-bg-dark',
  'bg-site-glass-20',
  'bg-site-brand-light',
  'bg-site-text-light',
];

function TileSet({ hidden }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 gap-4 pr-4">
      {TILES.map((tile, index) => (
        <li
          className={`flex size-28 shrink-0 items-center justify-center rounded-xl text-label-base text-fg-inverse ${tile}`}
          key={tile}
        >
          {index + 1}
        </li>
      ))}
    </ul>
  );
}

function SlotCycleDemo() {
  return (
    <Example
      description="Items step through fixed slots, each with its own size and opacity; the top one wraps to the bottom. Runs only while on screen."
      title="slot-cycle"
      contentClassName="justify-center py-8"
    >
      <SlotCycle
        className="w-[210px]"
        currentSlot={2}
        getKey={(step) => step}
        itemClassName="flex items-center rounded-full border border-subtle bg-bg-surface px-4 text-body-sm text-fg-default"
        items={STEPS}
        label="Project steps"
        renderItem={(step) => step}
        slots={SLOTS}
      />
    </Example>
  );
}

function DragMarqueeDemo() {
  const { nudge, trackRef, viewportRef } = useDragMarquee({ speed: 40 });

  return (
    <Example
      description="Hook: a seamless auto-drifting track you can drag or swipe. It pauses on hover and focus. The first child of the track is the measured set; repeat it twice more."
      title="drag-marquee"
      contentClassName="flex-col items-stretch"
    >
      <div className="cursor-grab touch-pan-y overflow-hidden" ref={viewportRef}>
        <div className="flex w-max" ref={trackRef}>
          <TileSet />
          <TileSet hidden />
          <TileSet hidden />
        </div>
      </div>
      <div className="flex gap-2">
        <Button onClick={() => nudge(-200)} size="sm" variant="secondary">
          Previous
        </Button>
        <Button onClick={() => nudge(200)} size="sm" variant="secondary">
          Next
        </Button>
      </div>
    </Example>
  );
}

function ReplayCounterDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const count = useReplayCounter(ref, { every: 3 });

  return (
    <Example
      description="Hook: options every (seconds), amount. Returns 0 until the element is on screen, then 1, plus one every few seconds while it stays visible. Use it as a React key to restart children."
      title="use-replay-counter"
    >
      <div
        className="rounded-xl border border-subtle px-6 py-4 text-body-sm text-fg-default"
        ref={ref}
      >
        Plays so far: <span key={count}>{count}</span>
      </div>
    </Example>
  );
}

export function MotionLoopCycle() {
  return (
    <>
      <SlotCycleDemo />
      <DragMarqueeDemo />
      <ReplayCounterDemo />
    </>
  );
}
