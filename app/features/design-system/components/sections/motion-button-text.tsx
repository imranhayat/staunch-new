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
  { label: 'Start project', surface: 'bg-site-bg-dark', variant: 'site-primary' },
  { label: 'See our work', surface: 'bg-site-bg-dark', variant: 'site-glass' },
  { label: 'Book a call', surface: 'bg-site-brand', variant: 'site-white' },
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
          contentClassName="bg-site-bg-dark"
        >
          <RollLetters
            className="font-site-heading text-site-heading-md text-site-text-light"
            hoverClassName="text-site-brand-lighter"
            label="Hover the letters"
          />
          <ControlledRollCard />
        </Example>

        <Example
          description="RollLink wraps RollLetters in a plain anchor. The roll also plays on keyboard focus."
          title="roll-letters (RollLink)"
          contentClassName="gap-8 bg-site-bg-dark"
        >
          {NAV_LINKS.map(({ href, label }) => (
            <RollLink
              href={href}
              hoverClassName="text-site-brand-lighter"
              key={href}
              label={label}
              labelClassName="font-site-mono text-site-label text-site-text-light"
              onClick={(event) => event.preventDefault()}
            />
          ))}
        </Example>

        <Example
          description="Scroll this page: each word fills from the rest colour to the active colour."
          title="scroll-fill-text"
          contentClassName="bg-site-bg-light py-24"
        >
          <ScrollFillText
            as="h3"
            className="font-site-heading text-site-display-sm font-semibold tracking-tight"
            text={SCROLL_COPY}
          />
        </Example>

        <Example
          description="Words spring in from a 2px blur when the heading scrolls into view."
          title="blur-in-words"
          contentClassName="flex-col items-start bg-site-bg-dark"
        >
          <BlurInWords
            as="h3"
            className="font-site-heading text-site-display-sm font-semibold text-site-text-light"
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
      className="flex items-center gap-3 rounded-lg border border-site-glass-stroke bg-site-glass-10 px-4 py-3"
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      <RollLetters
        className="font-site-mono text-site-label text-site-text-light"
        hoverClassName="text-site-brand-lighter"
        hovered={hovered}
        label="Read the case study"
      />
      <ArrowUpRightIcon className="text-site-text-light" />
    </div>
  );
}
