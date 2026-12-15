import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

import { type ConnectedCardItem, ConnectedCards } from '@/shared/motion/loop/connected-cards';
import { ScrollReveal } from '@/shared/motion/scroll/scroll-reveal';
import { useReducedMotion } from '@/shared/ui/motion';

export type IntegrationGroup = {
  items: readonly ConnectedCardItem[];
  title: string;
};

export type IntegrationsSectionProps = {
  /** Small pill above the heading. */
  pill: string;
  title: string;
  intro: string;
  /** Big numbers under the intro, e.g. `8` integrations. */
  counts: readonly { label: string; value: string }[];
  groups: readonly IntegrationGroup[];
};

function GroupTitle({ children }: { children: string }) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ offset: ['0.12 end', '0.55 end'], target: ref });
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <ScrollReveal range={[0, 0.55]}>
      <div
        className="flex items-center gap-[calc(var(--s)*16)] font-site-mono text-[calc(var(--s)*12)] leading-[calc(var(--s)*16)] tracking-[0.1em] text-site-cs-lime uppercase"
        ref={ref}
      >
        {children}
        <motion.span
          aria-hidden
          className="h-px flex-1 origin-left bg-linear-to-r from-site-cs-lime/60 to-site-cs-lime/0"
          style={{ scaleX: reduced ? 1 : scaleX }}
        />
      </div>
    </ScrollReveal>
  );
}

/**
 * Dark Integrations panel: a sticky left column (pill, title, intro, counts) beside groups of connected cards. The whole
 * panel scales with its width (`--s`, 1 at 1440px) and falls back to one column below 900px.
 */
export function IntegrationsSection({
  counts,
  groups,
  intro,
  pill,
  title,
}: IntegrationsSectionProps) {
  const starts = groups.map((_, i) =>
    groups.slice(0, i).reduce((sum, group) => sum + group.items.length, 0),
  );

  return (
    <section className="@container relative w-full overflow-clip bg-site-cs-integrations-bg text-site-bg-light">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(105%_58%_at_72%_114%,rgb(134_137_250),rgb(110_106_232/0.8)_40%,rgb(60_60_170/0)_80%),radial-gradient(70%_50%_at_2%_114%,rgb(120_98_200/0.95),rgb(84_70_160/0.45)_50%,rgb(40_30_100/0)_80%),radial-gradient(34%_52%_at_104%_60%,rgb(52_88_210/0.7),rgb(40_70_190/0)_75%),radial-gradient(30%_60%_at_-6%_62%,rgb(112_96_190/0.6),rgb(60_50_120/0)_78%),radial-gradient(40%_22%_at_0%_0%,rgb(52_56_120/0.55),transparent_75%)]"
      />
      <div className="relative mx-auto grid w-[calc(var(--s)*1360)] grid-cols-1 items-start gap-y-[calc(var(--s)*50)] py-[calc(var(--s)*120)] [--s:calc(100cqw/1440)] max-[899px]:[--s:max(calc(100cqw/860),0.75px)] max-[899px]:w-[min(calc(var(--s)*780),calc(100%-40px))] max-[899px]:py-[calc(var(--s)*80)] min-[900px]:grid-cols-[calc(var(--s)*450)_1fr] min-[900px]:gap-x-[calc(var(--s)*80)]">
        <div className="min-[900px]:sticky min-[900px]:top-[calc(var(--s)*120)]">
          <ScrollReveal range={[0, 0.55]}>
            <span className="inline-block rounded-[calc(var(--s)*9)] bg-site-cs-integrations-pill/30 px-[calc(var(--s)*22)] py-[calc(var(--s)*9)] text-[calc(var(--s)*15)] font-medium tracking-[0.01em]">
              {pill}
            </span>
          </ScrollReveal>
          <ScrollReveal range={[0, 0.55]}>
            <h2 className="mt-[calc(var(--s)*30)] mb-0 text-[40px] leading-[1.04] font-medium tracking-[-0.025em]">
              {title}
            </h2>
          </ScrollReveal>
          <ScrollReveal range={[0, 0.55]}>
            <p className="mt-[calc(var(--s)*34)] mb-0 text-[calc(var(--s)*19)] leading-[1.65] text-site-bg-light/85">
              {intro}
            </p>
          </ScrollReveal>
          <ScrollReveal
            className="mt-[calc(var(--s)*40)] flex gap-[calc(var(--s)*40)]"
            range={[0, 0.55]}
          >
            {counts.map((count) => (
              <div
                className="font-site-mono text-[calc(var(--s)*12)] tracking-[0.06em] text-site-bg-light/75 uppercase"
                key={count.label}
              >
                <b className="mb-[calc(var(--s)*6)] block font-sans text-[calc(var(--s)*44)] leading-none font-normal tracking-normal text-site-bg-light">
                  {count.value}
                </b>
                {count.label}
              </div>
            ))}
          </ScrollReveal>
        </div>
        <div className="flex flex-col gap-[calc(var(--s)*30)]">
          {groups.map((group, groupIndex) => (
            <div
              className="flex flex-col gap-[calc(var(--s)*30)] not-first:mt-[calc(var(--s)*27)]"
              key={group.title}
            >
              <GroupTitle>{group.title}</GroupTitle>
              <ConnectedCards items={group.items} startIndex={starts[groupIndex]} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
