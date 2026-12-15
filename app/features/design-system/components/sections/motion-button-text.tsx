import { ArrowUpRightIcon } from '@phosphor-icons/react/ArrowUpRight';
import { useState } from 'react';

import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { RollButton } from '@/shared/motion/button';
import { BlurInWords, RollLetters, RollLink, ScrollFillText } from '@/shared/motion/text';
import { Button } from '@/shared/ui/button';

import { MotionButtonTextFx } from './motion-button-text-fx';

const NAV_LINKS = [
  { href: '#work', label: 'Our work' },
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About us' },
  { href: '#contact', label: 'Contact' },
];

const BUTTON_VARIANTS = [
  { label: 'Start project', surface: 'bg-black', variant: 'site-primary' },
  { label: 'See our work', surface: 'bg-black', variant: 'site-glass' },
  { label: 'Book a call', surface: 'bg-primary', variant: 'site-white' },
] as const;

const SCROLL_COPY = 'Design that gets you funded,\nand is built to scale with your team.';
const BLUR_COPY = 'Products that ship,\nnot just look good.';

const ICON = <ArrowUpRightIcon weight="bold" />;

export function MotionButtonTextSection() {
  const [blurRun, setBlurRun] = useState(0);

  return (
    <ComponentSection
      id="motion-button-text"
      title="Motion: button and text"
      description="Named animations from the design studio site: rolling buttons and links, scroll-filled and blur-in headings. Each one is static under reduced motion."
    >
      <div className="space-y-8" data-site="staunch">
        <Example
          description="Hover or tab to a button. Built on the site Button, so variants, sizes and focus rings are inherited."
          title="roll-button"
        >
          {BUTTON_VARIANTS.map(({ label, surface, variant }) => (
            <div
              className={`flex flex-wrap items-center gap-4 rounded-lg p-6 ${surface}`}
              key={variant}
            >
              <RollButton icon={ICON} variant={variant}>
                {label}
              </RollButton>
              <RollButton icon={ICON} size="md" variant={variant}>
                {label}
              </RollButton>
              <RollButton href="#roll-button" variant={variant}>
                Link, no icon
              </RollButton>
              <RollButton disabled icon={ICON} variant={variant}>
                Disabled
              </RollButton>
            </div>
          ))}
        </Example>

        <Example
          description="Hover the label, or the whole card for the controlled form."
          title="roll-letters"
          contentClassName="bg-black"
        >
          <RollLetters
            className="font-display text-heading-lg text-neutral-300"
            hoverClassName="text-primary-light"
            label="Hover the letters"
          />
          <ControlledRollCard />
        </Example>

        <Example
          description="RollLink wraps RollLetters in a plain anchor. The roll also plays on keyboard focus."
          title="roll-letters (RollLink)"
          contentClassName="gap-8 bg-black"
        >
          {NAV_LINKS.map(({ href, label }) => (
            <RollLink
              href={href}
              hoverClassName="text-primary-light"
              key={href}
              label={label}
              labelClassName="font-label text-body-lg text-neutral-300"
              onClick={(event) => event.preventDefault()}
            />
          ))}
        </Example>

        <Example
          description="Scroll this page: each word fills from the rest colour to the active colour."
          title="scroll-fill-text"
          contentClassName="bg-white py-24"
        >
          <ScrollFillText
            as="h3"
            className="font-display text-display-md font-semibold tracking-tight"
            text={SCROLL_COPY}
          />
        </Example>

        <Example
          description="Words spring in from a 2px blur when the heading scrolls into view."
          title="blur-in-words"
          contentClassName="flex-col items-start bg-black"
        >
          <BlurInWords
            as="h3"
            className="font-display text-display-md font-semibold text-neutral-300"
            key={blurRun}
            text={BLUR_COPY}
          />
          <Button onClick={() => setBlurRun((run) => run + 1)} size="sm" variant="site-glass">
            Replay
          </Button>
        </Example>

        <MotionButtonTextFx />
      </div>
    </ComponentSection>
  );
}

function ControlledRollCard() {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="flex items-center gap-3 rounded-lg border border-white-a10 bg-white-a10 px-4 py-3"
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      <RollLetters
        className="font-label text-body-lg text-neutral-300"
        hoverClassName="text-primary-light"
        hovered={hovered}
        label="Read the case study"
      />
      <ArrowUpRightIcon className="text-neutral-300" />
    </div>
  );
}
