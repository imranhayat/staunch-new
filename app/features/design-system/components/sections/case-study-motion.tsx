import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { ConnectedCards } from '@/shared/motion/loop/connected-cards';
import { ScreenCycle } from '@/shared/motion/media';
import { HoverZoom } from '@/shared/motion/reveal/hover-zoom';
import { MobileAccordion, MobileAccordionMedia } from '@/shared/motion/reveal/mobile-accordion';
import { PanelAccordion } from '@/shared/motion/reveal/panel-accordion';
import { TechTile } from '@/shared/motion/reveal/tech-tile';
import type { FolderDropItem } from '@/shared/motion/scroll/folder-drop-math';
import { PinnedStory } from '@/shared/motion/scroll/pinned-story';
import { ScrollFolderDrop } from '@/shared/motion/scroll/scroll-folder-drop';
import { ScrollPillStage } from '@/shared/motion/scroll/scroll-pill-stage';
import { ScrollReveal } from '@/shared/motion/scroll/scroll-reveal';
import { ScrollRows } from '@/shared/motion/scroll/scroll-rows';
import { TechLogoImage } from '@/shared/site/case-study';
import { TECH_LOGOS } from '@/shared/site/logos';

const OPEN_FRAME = 'overflow-visible';

const DROP_BADGES: readonly FolderDropItem[] = [
  {
    alt: 'SOC',
    delay: 0,
    from: { rotate: 0, x: 773, y: 574 },
    id: 'soc',
    size: 452,
    src: '/images/healthtech/badge-soc.webp',
    to: { rotate: 0, x: 720, y: 1374 },
  },
  {
    alt: 'HIPAA',
    delay: 0.07,
    from: { rotate: -15, x: 418, y: 384 },
    id: 'hipaa',
    size: 491,
    src: '/images/healthtech/badge-hipaa.webp',
    to: { rotate: -9, x: 647, y: 1258 },
  },
  {
    alt: 'HL7',
    delay: 0.14,
    from: { rotate: 23.15, x: 1088, y: 390 },
    id: 'hl7',
    size: 506,
    src: '/images/healthtech/badge-hl7.webp',
    to: { rotate: 9, x: 791, y: 1293 },
  },
  {
    alt: 'HITRUST',
    delay: 0.21,
    from: { rotate: 0, x: 745, y: 232 },
    id: 'hitrust',
    size: 452,
    src: '/images/healthtech/badge-hitrust.webp',
    to: { rotate: 0, x: 719, y: 1278 },
  },
];
const ROOT = '/images/case-studies';

function Picture({ name, className }: { className?: string; name: string }) {
  return (
    <img
      alt=""
      className={className ?? 'size-full object-cover'}
      height={684}
      loading="lazy"
      src={`${ROOT}/${name}.webp`}
      width={1308}
    />
  );
}

const ROWS = [1, 2, 3].map((n) => ({
  body: 'Each row fills word by word while the picture beside it follows.',
  id: `row-${n}`,
  image: <Picture name={`bliv/challenge-${n}`} />,
  label: String(n).padStart(2, '0'),
  lead: `Challenge ${n}:`,
}));

const PANELS = [1, 2, 3].map((n) => ({
  id: `panel-${n}`,
  image: <Picture name={`homebldr/challenge-${n === 1 ? 1 : n === 2 ? 4 : 5}`} />,
  label: `Panel ${n}`,
  tag: `0${n} / 03`,
  text: 'Scroll or click a panel to open it; the others fold to a narrow strip.',
  title: `Panel ${n}`,
}));

const STEPS = [1, 2, 3].map((n) => ({
  id: `step-${n}`,
  media: <Picture name={`bliv/solution-${n}`} />,
  text: (
    <div className="text-white">
      <p className="m-0 text-heading-sm">Step {n}</p>
      <p className="m-0 text-neutral-300">The picture reveals, the copy swaps, the bar fills.</p>
    </div>
  ),
}));

const CAPABILITIES = '/images/healthtech/capabilities';
const PHONE_FRAME = { height: 1400, src: `${CAPABILITIES}/frame.webp`, width: 1028 };
const PHONE_SCREENS = [1, 2, 3].map((n) => `${CAPABILITIES}/screen-${n}.webp`);
const PILLS = [
  'Turn data into one system',
  'Stay compliant from day one',
  'Automate repetitive work',
].map((label) => ({ id: label, label }));

const CARDS = ['DoseSpot', 'Surescripts', 'Stripe'].map((title) => ({
  description: 'Connected card with a sheen, a pulse badge and a travelling dot.',
  id: title,
  title,
}));

export function CaseStudyMotionSection() {
  return (
    <ComponentSection
      description="Motion items extracted from the case study pages. Under reduced motion each shows its static end state; below 900px the pinned ones stack."
      id="motion-case-study"
      title="Motion library: case study"
    >
      <Example
        description="Props: children (img or video), className. Zooms about 8.7% over 0.8s on hover or focus."
        title="hover-zoom"
      >
        <HoverZoom className="h-60 w-80 rounded-3xl">
          <Picture name="bliv/overview" />
        </HoverZoom>
      </Example>

      <Example
        description="Props: children, from ('rise' 44px or 'right' 70px), distance, range, className. Scroll-linked, not time-based."
        title="scroll-reveal"
        contentClassName={OPEN_FRAME}
      >
        <div className="flex flex-col gap-6">
          <ScrollReveal className="rounded-xl bg-black p-6 text-white">Rises in</ScrollReveal>
          <ScrollReveal className="rounded-xl bg-black p-6 text-white" from="right">
            Slides in from the right
          </ScrollReveal>
        </div>
      </Example>

      <Example
        description="Props: glow (colour), icon, name, category, index, className. Rises with the scroll, lifts and glows on hover."
        title="tech-tile"
      >
        <div className="flex gap-4 bg-black p-6">
          <TechTile
            glow="var(--color-info-450)"
            icon={<TechLogoImage asset={TECH_LOGOS.react} name="React" />}
            index={0}
            name="React"
            category="Frontend"
          />
          <TechTile
            glow="var(--color-warning-400)"
            icon={<TechLogoImage asset={TECH_LOGOS.aws} name="AWS" />}
            index={1}
            name="AWS"
            category="Cloud"
          />
        </div>
      </Example>

      <Example
        description="Props: items (id, title, description), startIndex, fills, className. Pulse 9.6s, ring 4.5s, sheen 7s; loops pause off screen."
        title="connected-cards"
        contentClassName={OPEN_FRAME}
      >
        <div className="@container bg-neutral-2200 p-6 [--s:calc(100cqw/1440)]">
          <ConnectedCards items={CARDS} />
        </div>
      </Example>

      <Example
        description="Props: panels (id, label, tag, title, text, image), scrollLength, heading. Pins while scrolled; click opens a panel."
        title="panel-accordion"
        contentClassName={OPEN_FRAME}
      >
        <div className="bg-black py-10">
          <PanelAccordion panels={PANELS} scrollLength={1200} />
        </div>
      </Example>

      <Example
        description="Props: items (id, title, tag, content), buttonLabel. Tap a title to open it; the first starts open. Used below 900px by the challenge and solution sections."
        title="mobile-accordion"
      >
        <div className="mx-auto max-w-98 bg-black px-5 py-6">
          <MobileAccordion
            items={PANELS.map((panel) => ({
              content: (
                <>
                  <MobileAccordionMedia>{panel.image}</MobileAccordionMedia>
                  <p className="mt-4 mb-0 text-body-lg leading-6 text-white/85">{panel.text}</p>
                </>
              ),
              id: panel.id,
              tag: panel.tag,
              title: panel.title,
            }))}
          />
        </div>
      </Example>

      <Example
        description="Props: rows (id, label, lead, body, image), heading, scrollPerRow, frameClassName, listClassName. Rows fill in turn; images crossfade."
        title="scroll-rows"
        contentClassName={OPEN_FRAME}
      >
        <div className="bg-black px-6 py-10 text-white">
          <ScrollRows frameClassName="aspect-[1.2/1] w-full" rows={ROWS} scrollPerRow={240} />
        </div>
      </Example>

      <Example
        description="Props: steps (id, text, media, layout, mediaClassName), scrollPerStep, mediaShare, mediaAspect, stageClassName. Picture reveals, copy swaps, progress bar fills."
        title="pinned-story"
        contentClassName={OPEN_FRAME}
      >
        <div className="bg-black px-6 py-10">
          <PinnedStory mediaAspect={1.6} scrollPerStep={300} steps={STEPS} />
        </div>
      </Example>

      <Example
        description="Props: frame, screens, alt, intervalMs, startDelayMs, screenInset. Starts after load, pauses off-screen and when the tab is hidden."
        title="screen-cycle"
      >
        <div className="flex justify-center bg-primary-soft py-6">
          <ScreenCycle alt="Phone" className="h-80" frame={PHONE_FRAME} screens={PHONE_SCREENS} />
        </div>
      </Example>

      <Example
        description="Props: heading, items (id, label), device, background, icon, layout, scrollScreens. Cards rise, grow and straighten into two columns while the stage is pinned."
        title="scroll-pill-stage"
        contentClassName={OPEN_FRAME}
      >
        <div className="w-full bg-primary-soft">
          <ScrollPillStage
            device={
              <ScreenCycle
                alt="Phone"
                className="absolute bottom-[-2%] left-1/2 z-4 h-[60svh] -translate-x-1/2"
                frame={PHONE_FRAME}
                screens={PHONE_SCREENS}
              />
            }
            heading={
              <h3 className="m-0 text-display-sm font-medium text-neutral-1150">Scroll to fill</h3>
            }
            items={PILLS}
            scrollScreens={1.5}
          />
        </div>
      </Example>

      <Example
        description="Props: items (id, src, alt, size, delay, from and to poses), children (title and copy), scrollScreens, camera, folder, headingTop, stage. Badges drop into the glass folder while the stage is pinned."
        title="scroll-folder-drop"
        contentClassName={OPEN_FRAME}
      >
        <div className="w-full">
          <ScrollFolderDrop items={DROP_BADGES} scrollScreens={1.5}>
            <h3 className="m-0 font-display text-display-sm font-medium text-white">
              Everything lands in one place
            </h3>
          </ScrollFolderDrop>
        </div>
      </Example>
    </ComponentSection>
  );
}
