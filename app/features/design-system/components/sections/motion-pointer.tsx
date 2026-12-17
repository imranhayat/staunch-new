import { motion } from 'motion/react';
import { useState } from 'react';
import { Link } from 'react-router';

import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { DualCursor, useCardCarousel } from '@/shared/motion/pointer';
import { Button } from '@/shared/ui/button';

const CARDS = ['Discover', 'Define', 'Design', 'Build', 'Test', 'Launch'] as const;

function CardCarouselDemo() {
  const { canNext, canPrev, index, next, prev, trackRef, viewportRef, x } = useCardCarousel({
    count: CARDS.length,
  });

  return (
    <div className="flex w-full flex-col gap-3">
      <div
        aria-label="Steps"
        aria-roledescription="carousel"
        className="cursor-grab touch-pan-y overflow-hidden outline-none select-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-primary data-[dragging=true]:cursor-grabbing"
        ref={viewportRef}
        role="region"
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        tabIndex={0}
      >
        <motion.ul className="flex w-max gap-4" ref={trackRef} style={{ x }}>
          {CARDS.map((card, position) => (
            <li
              className="flex h-32 w-56 shrink-0 items-center justify-center rounded-xl border border-subtle bg-bg-surface text-body-base text-fg-default aria-current:border-primary"
              aria-current={position === index || undefined}
              key={card}
            >
              {position + 1}. {card}
            </li>
          ))}
        </motion.ul>
      </div>
      <div className="flex gap-2">
        <Button disabled={!canPrev} onClick={prev} size="sm" variant="secondary">
          Previous
        </Button>
        <Button disabled={!canNext} onClick={next} size="sm" variant="secondary">
          Next
        </Button>
      </div>
    </div>
  );
}

export function MotionPointerSection() {
  const [on, setOn] = useState(false);

  return (
    <ComponentSection
      description="Pointer-driven effects. They need a mouse or trackpad and are off under reduced motion."
      id="motion-pointer"
      title="Motion library: pointer"
    >
      <Example
        description="Props: className, interactiveSelector, magnetic, ringSize, ringSizeHover, dotSize, dotSizeHover. Turn it on, then move over the buttons and the field. It is global while on."
        title="dual-cursor"
      >
        <div className="flex flex-wrap items-center gap-4">
          <Button onClick={() => setOn((value) => !value)} size="sm" variant="secondary">
            {on ? 'Turn dual cursor off' : 'Turn dual cursor on'}
          </Button>
          <Button size="sm" variant="tonal">
            Hover me
          </Button>
          <Link className="text-body-sm underline" to="#motion-pointer">
            A link
          </Link>
          <input
            aria-label="Text field (native cursor stays)"
            className="h-9 rounded-md border border-subtle px-3 text-body-sm"
            placeholder="Text field keeps the native caret"
          />
        </div>
        {on ? <DualCursor /> : null}
      </Example>
      <Example
        description="Hook: options count, onIndexChange. Returns index, next, prev, goTo, canNext, canPrev, viewportRef, trackRef, x. Drag or swipe, use the buttons, or focus the strip and press ArrowLeft, ArrowRight, Home or End."
        title="use-card-carousel"
      >
        <CardCarouselDemo />
      </Example>
    </ComponentSection>
  );
}
