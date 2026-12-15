import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { ConnectedCards } from '@/shared/motion/loop/connected-cards';
import { HoverZoom } from '@/shared/motion/reveal/hover-zoom';
import { MobileAccordion, MobileAccordionMedia } from '@/shared/motion/reveal/mobile-accordion';
import { PanelAccordion } from '@/shared/motion/reveal/panel-accordion';
import { TechTile } from '@/shared/motion/reveal/tech-tile';
import { PinnedStory } from '@/shared/motion/scroll/pinned-story';
import { ScrollReveal } from '@/shared/motion/scroll/scroll-reveal';
import { ScrollRows } from '@/shared/motion/scroll/scroll-rows';
import { TechLogoImage } from '@/shared/site/case-study';
import { TECH_LOGOS } from '@/shared/site/logos';

const OPEN_FRAME = 'overflow-visible';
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
    <div className="text-site-bg-light">
      <p className="m-0 text-site-body-lg">Step {n}</p>
      <p className="m-0 text-site-text-light">
        The picture reveals, the copy swaps, the bar fills.
      </p>
    </div>
  ),
}));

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
        <HoverZoom className="h-[240px] w-[320px] rounded-[28px]">
          <Picture name="bliv/overview" />
        </HoverZoom>
      </Example>

      <Example
        description="Props: children, from ('rise' 44px or 'right' 70px), distance, range, className. Scroll-linked, not time-based."
        title="scroll-reveal"
        contentClassName={OPEN_FRAME}
      >
        <div className="flex flex-col gap-6">
          <ScrollReveal className="rounded-xl bg-site-bg-dark p-6 text-site-bg-light">
            Rises in
          </ScrollReveal>
          <ScrollReveal className="rounded-xl bg-site-bg-dark p-6 text-site-bg-light" from="right">
            Slides in from the right
          </ScrollReveal>
        </div>
      </Example>

      <Example
        description="Props: glow (colour), icon, name, category, index, className. Rises with the scroll, lifts and glows on hover."
        title="tech-tile"
      >
        <div className="flex gap-4 bg-site-bg-dark p-6">
          <TechTile
            glow="var(--color-site-cs-tile-react)"
            icon={<TechLogoImage asset={TECH_LOGOS.react} name="React" />}
            index={0}
            name="React"
            category="Frontend"
          />
          <TechTile
            glow="var(--color-site-cs-tile-aws)"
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
        <div className="@container bg-site-cs-integrations-bg p-6 [--s:calc(100cqw/1440)]">
          <ConnectedCards items={CARDS} />
        </div>
      </Example>

      <Example
        description="Props: panels (id, label, tag, title, text, image), scrollLength, heading. Pins while scrolled; click opens a panel."
        title="panel-accordion"
        contentClassName={OPEN_FRAME}
      >
        <div className="bg-site-bg-dark py-10">
          <PanelAccordion panels={PANELS} scrollLength={1200} />
        </div>
      </Example>

      <Example
        description="Props: items (id, title, tag, content), buttonLabel. Tap a title to open it; the first starts open. Used below 900px by the challenge and solution sections."
        title="mobile-accordion"
      >
        <div className="mx-auto max-w-[390px] bg-site-bg-dark px-5 py-6">
          <MobileAccordion
            items={PANELS.map((panel) => ({
              content: (
                <>
                  <MobileAccordionMedia>{panel.image}</MobileAccordionMedia>
                  <p className="mt-4 mb-0 text-[16px] leading-6 text-site-bg-light/85">
                    {panel.text}
                  </p>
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
        <div className="bg-site-bg-dark px-6 py-10 text-site-bg-light">
          <ScrollRows frameClassName="aspect-[1.2/1] w-full" rows={ROWS} scrollPerRow={240} />
        </div>
      </Example>

      <Example
        description="Props: steps (id, text, media, layout, mediaClassName), scrollPerStep, mediaShare, mediaAspect, stageClassName. Picture reveals, copy swaps, progress bar fills."
        title="pinned-story"
        contentClassName={OPEN_FRAME}
      >
        <div className="bg-site-bg-dark px-6 py-10">
          <PinnedStory mediaAspect={1.6} scrollPerStep={300} steps={STEPS} />
        </div>
      </Example>
    </ComponentSection>
  );
}
