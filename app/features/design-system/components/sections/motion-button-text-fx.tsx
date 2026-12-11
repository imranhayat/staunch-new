import { ArrowUpRightIcon } from '@phosphor-icons/react/ArrowUpRight';
import { useState } from 'react';

import { Example } from '@/features/design-system/components/Showcase';
import { CtaButton, IconPop } from '@/shared/motion/button';
import { LettersIn, RotatingWord } from '@/shared/motion/text';
import { Button } from '@/shared/ui/button';

const CTA_VARIANTS = [
  { label: 'Start project', surface: 'bg-site-bg-dark', variant: 'site-primary' },
  { label: 'See our work', surface: 'bg-site-bg-dark', variant: 'site-glass' },
  { label: 'Book a call', surface: 'bg-site-bg-dark', variant: 'site-white' },
] as const;

const ROTATING_WORDS = ['Healthtech', 'Proptech', 'Edtech'] as const;

const ICON_POP_CLASS =
  'flex size-12 items-center justify-center rounded-full bg-site-glass-20 text-fg-inverse';

function CtaButtonDemo() {
  return (
    <Example
      description="Hover or tab to a button: a light runs around the border, the letters roll up and it lifts. Press to darken. Size never changes."
      title="cta-button"
      contentClassName="flex-col items-stretch"
    >
      {CTA_VARIANTS.map(({ label, surface, variant }) => (
        <div
          className={`flex flex-wrap items-center gap-4 rounded-lg p-8 ${surface}`}
          key={variant}
        >
          <CtaButton variant={variant}>{label}</CtaButton>
          <CtaButton size="md" variant={variant}>
            {label}
          </CtaButton>
          <CtaButton href="#cta-button" variant={variant}>
            Link version
          </CtaButton>
        </div>
      ))}
    </Example>
  );
}

function IconPopDemo() {
  return (
    <Example
      description="Hover or focus: the link lifts and fills white, the glyph turns violet, pops and tilts. Size and shape come from className."
      title="icon-pop"
      contentClassName="gap-4 bg-site-bg-dark p-8"
    >
      <IconPop aria-label="Open the case study" className={ICON_POP_CLASS} href="#icon-pop">
        <ArrowUpRightIcon size={20} weight="bold" />
      </IconPop>
      <IconPop
        aria-label="Open the case study, small"
        className="flex size-10 items-center justify-center rounded-full bg-site-glass-20 text-fg-inverse"
        href="#icon-pop"
      >
        <ArrowUpRightIcon size={16} weight="bold" />
      </IconPop>
    </Example>
  );
}

function LettersInDemo() {
  const [run, setRun] = useState(0);

  return (
    <Example
      description="Each letter rolls up out of a word mask with a stagger, from the first paint. Replay remounts it."
      title="letters-in"
      contentClassName="flex-col items-start bg-site-bg-dark p-8"
    >
      <LettersIn
        as="h3"
        className="font-site-heading text-site-display-sm font-semibold text-site-text-light"
        key={run}
        text="Designed to be built"
      />
      <Button onClick={() => setRun((value) => value + 1)} size="sm" variant="site-glass">
        Replay
      </Button>
    </Example>
  );
}

function RotatingWordDemo() {
  return (
    <Example
      description="Cycles through the words with the button text roll. Slot widths ease so the word keeps its natural spacing."
      title="rotating-word"
      contentClassName="bg-site-bg-dark p-8"
    >
      <h3 className="font-site-heading text-site-heading-md font-semibold text-site-text-light">
        Building the next <RotatingWord words={ROTATING_WORDS} /> product
      </h3>
    </Example>
  );
}

export function MotionButtonTextFx() {
  return (
    <>
      <CtaButtonDemo />
      <IconPopDemo />
      <LettersInDemo />
      <RotatingWordDemo />
    </>
  );
}
