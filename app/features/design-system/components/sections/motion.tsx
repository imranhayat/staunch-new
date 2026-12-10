import { useState } from 'react';

import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { Button } from '@/shared/ui/button';
import {
  CountUp,
  DrawPath,
  GrowBar,
  Reveal,
  type RevealVariant,
  Stagger,
} from '@/shared/ui/motion';

const REVEAL_VARIANTS: RevealVariant[] = ['fade', 'rise', 'slide', 'pop', 'scale'];

const TILE_CLASS =
  'flex h-16 min-w-24 items-center justify-center rounded-xl border border-subtle bg-bg-surface px-3 text-body-sm text-fg-default';

export function MotionSection() {
  const [run, setRun] = useState(0);

  return (
    <ComponentSection
      description="Entrance motion from the design file, written once in motion.css and applied by layouts and primitives. Pages never add their own: AuthFrame animates every auth screen, AppChrome every in-app screen, CrudScreen every list, Dialog every dialog. Reveal and Stagger are for blocks inside a card. Every entrance is off under reduced motion."
      id="motion"
      title="Motion"
    >
      <div>
        <Button onClick={() => setRun((value) => value + 1)} size="sm" variant="secondary">
          Replay
        </Button>
      </div>

      <Example
        title="Reveal"
        description="fade and rise are 500ms, slide is 550ms, pop is 500ms, scale is 700ms. Rise, slide and scale use cubic-bezier(0.2, 0.8, 0.2, 1)."
      >
        <div className="flex flex-wrap gap-3" key={`reveal-${run}`}>
          {REVEAL_VARIANTS.map((variant) => (
            <Reveal className={TILE_CLASS} key={variant} variant={variant}>
              {variant}
            </Reveal>
          ))}
        </div>
      </Example>

      <Example title="Stagger" description="Direct children rise 70ms apart, first 8 only">
        <Stagger className="flex flex-wrap gap-3" key={`stagger-${run}`}>
          {[1, 2, 3, 4, 5].map((item) => (
            <div className={TILE_CLASS} key={item}>
              Item {item}
            </div>
          ))}
        </Stagger>
      </Example>

      <Example title="Data visuals" description="GrowBar, CountUp and DrawPath for dashboard cards">
        <div className="flex w-full max-w-md flex-col gap-4" key={`data-${run}`}>
          <div className="h-2 overflow-hidden rounded-full bg-bg-muted">
            <GrowBar value={72} />
          </div>
          <div className="text-display-sm font-semibold text-fg-default">
            <CountUp value={1284} />
          </div>
          <svg aria-hidden className="size-12 text-fg-success" fill="none" viewBox="0 0 24 24">
            <DrawPath
              d="M5 12.5l4.5 4.5L19 7.5"
              delay={200}
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
            />
          </svg>
        </div>
      </Example>
    </ComponentSection>
  );
}
