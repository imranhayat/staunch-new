import { useState } from 'react';

import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import {
  Appear,
  type AppearPreset,
  BurgerMorph,
  HeightCollapse,
  MenuDrop,
  PlusMinusIcon,
} from '@/shared/motion/reveal';
import { RollLink } from '@/shared/motion/text';
import { Button } from '@/shared/ui/button';

import { MotionRevealFx } from './motion-reveal-fx';

const PRESETS: AppearPreset[] = ['fade', 'slide-left', 'slide-right', 'lift', 'rise', 'scale'];

const FAQ = [
  {
    answer: 'A product design studio that designs beautiful, buildable products for founders.',
    question: 'What do you do?',
  },
  {
    answer: 'Most projects run from a few weeks to a couple of months, depending on scope.',
    question: 'How long does a project take?',
  },
];

const MENU_LINKS = [
  { href: '#work', label: 'Our work' },
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About us' },
];

const CARD_IMAGE = '/images/landing/team-partner-event.webp';

function AppearDemo() {
  const [run, setRun] = useState(0);

  return (
    <Example
      description="Presets: fade, slide-left, slide-right, lift, rise (y 140 spring), scale. Trigger is mount or in-view."
      title="appear"
      contentClassName="flex-col items-start"
    >
      <Button onClick={() => setRun((value) => value + 1)} size="sm" variant="secondary">
        Replay
      </Button>
      <div className="grid w-full grid-cols-2 gap-4 overflow-hidden md:grid-cols-6" key={run}>
        {PRESETS.map((preset) => (
          <Appear
            className="space-y-2 rounded-lg border border-subtle bg-bg-surface p-3"
            key={preset}
            preset={preset}
            trigger="mount"
          >
            <img alt="" className="aspect-4/3 w-full rounded-md object-cover" src={CARD_IMAGE} />
            <p className="text-body-sm">{preset}</p>
          </Appear>
        ))}
      </div>
    </Example>
  );
}

function CollapseDemo() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <Example
      description="HeightCollapse animates height 0 to auto and opacity. PlusMinusIcon turns a plus into a minus."
      title="height-collapse"
      contentClassName="flex-col items-stretch"
    >
      <div className="w-full max-w-lg space-y-3">
        {FAQ.map(({ answer, question }, index) => {
          const open = openIndex === index;
          return (
            <div className="rounded-lg border border-subtle bg-bg-surface" key={question}>
              <h4>
                <button
                  aria-controls={`collapse-panel-${index}`}
                  aria-expanded={open}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 p-4 text-left"
                  id={`collapse-trigger-${index}`}
                  onClick={() => setOpenIndex(open ? null : index)}
                  type="button"
                >
                  <span className="text-label-base">{question}</span>
                  <PlusMinusIcon open={open} />
                </button>
              </h4>
              <HeightCollapse
                aria-labelledby={`collapse-trigger-${index}`}
                id={`collapse-panel-${index}`}
                open={open}
                role="region"
              >
                <p className="px-4 pb-4 text-body-sm text-fg-secondary">{answer}</p>
              </HeightCollapse>
            </div>
          );
        })}
      </div>
    </Example>
  );
}

function BurgerDemo() {
  const [open, setOpen] = useState(false);

  return (
    <Example
      description="Three bars morph into an X. Bars follow the text colour."
      title="burger-morph"
    >
      <Button
        aria-expanded={open}
        aria-label="Toggle menu"
        onClick={() => setOpen((value) => !value)}
        size="icon-lg"
        variant="secondary"
      >
        <BurgerMorph open={open} />
      </Button>
      <Button
        aria-expanded={open}
        aria-label="Toggle menu, site"
        className="rounded-full"
        onClick={() => setOpen((value) => !value)}
        size="icon-md"
        variant="site-primary"
      >
        <BurgerMorph open={open} />
      </Button>
    </Example>
  );
}

function MenuDemo() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Example
      description="Opens a full-screen overlay: Escape or a click outside closes it, scroll is locked and focus returns to this button."
      title="menu-drop"
    >
      <div data-site="staunch">
        <Button
          aria-controls="menu-drop-demo"
          aria-expanded={open}
          onClick={() => setOpen(true)}
          size="md"
          variant="site-primary"
        >
          Open menu
        </Button>
        <MenuDrop
          ariaLabel="Demo navigation"
          className="md:inset-x-auto md:right-8 md:w-80"
          closeLabel="Close menu"
          footer={
            <Button block onClick={close} size="md" variant="site-white">
              Close
            </Button>
          }
          id="menu-drop-demo"
          items={MENU_LINKS.map(({ href, label }) => (
            <RollLink
              href={href}
              key={href}
              label={label}
              labelClassName="font-site-heading text-site-heading-md"
              onClick={(event) => {
                event.preventDefault();
                close();
              }}
            />
          ))}
          onClose={close}
          open={open}
        />
      </div>
    </Example>
  );
}

export function MotionRevealSection() {
  return (
    <ComponentSection
      id="motion-reveal"
      title="Motion: reveal and disclosure"
      description="Entrances, collapsing panels, the burger icon and the dropping menu. Each one shows its end state under reduced motion."
    >
      <AppearDemo />
      <CollapseDemo />
      <BurgerDemo />
      <MenuDemo />
      <MotionRevealFx />
    </ComponentSection>
  );
}
