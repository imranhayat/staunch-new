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
        className="flex items-center gap-[calc(var(--s)*16)] font-label text-[calc(var(--s)*12)] leading-[calc(var(--s)*16)] tracking-[0.1em] text-success-150 uppercase"
        ref={ref}
      >
        {children}
        <motion.span
          aria-hidden
          className="h-px flex-1 origin-left bg-linear-to-r from-success-150/60 to-success-150/0"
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
    <section className="@container relative w-full overflow-clip bg-neutral-2200 text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(105%_58%_at_72%_114%,var(--color-info-650),var(--color-info-950-a80)_40%,transparent_80%),radial-gradient(70%_50%_at_2%_114%,var(--color-primary-550-a95),var(--color-info-1350-a45)_50%,transparent_80%),radial-gradient(34%_52%_at_104%_60%,var(--color-info-1250-a70),transparent_75%),radial-gradient(30%_60%_at_-6%_62%,var(--color-primary-550-a60),transparent_78%),radial-gradient(40%_22%_at_0%_0%,var(--color-info-1550-a55),transparent_75%)]"
      />
      <div className="relative mx-auto grid w-[calc(var(--s)*1360)] grid-cols-1 items-start gap-y-[calc(var(--s)*50)] py-[calc(var(--s)*120)] [--s:calc(100cqw/1440)] max-900:[--s:max(calc(100cqw/860),--spacing(0.25))] max-900:w-[min(calc(var(--s)*780),calc(100%---spacing(10)))] max-900:py-[calc(var(--s)*80)] 900:grid-cols-[calc(var(--s)*450)_1fr] 900:gap-x-[calc(var(--s)*80)]">
        <div className="900:sticky 900:top-[calc(var(--s)*120)]">
          <ScrollReveal range={[0, 0.55]}>
            <span className="inline-block rounded-[calc(var(--s)*9)] bg-info-650/30 px-[calc(var(--s)*22)] py-[calc(var(--s)*9)] text-[calc(var(--s)*15)] font-medium tracking-[0.01em]">
              {pill}
            </span>
          </ScrollReveal>
          <ScrollReveal range={[0, 0.55]}>
            <h2 className="mt-[calc(var(--s)*30)] mb-0 text-42 leading-[1.04] font-medium tracking-[-0.025em]">
              {title}
            </h2>
          </ScrollReveal>
          <ScrollReveal range={[0, 0.55]}>
            <p className="mt-[calc(var(--s)*34)] mb-0 text-[calc(var(--s)*19)] leading-[1.65] text-white/85">
              {intro}
            </p>
          </ScrollReveal>
          {counts.length > 0 ? (
            <ScrollReveal
              className="mt-[calc(var(--s)*40)] flex gap-[calc(var(--s)*40)]"
              range={[0, 0.55]}
            >
              {counts.map((count) => (
                <div
                  className="font-label text-[calc(var(--s)*12)] tracking-[0.06em] text-white/75 uppercase"
                  key={count.label}
                >
                  <b className="mb-[calc(var(--s)*6)] block font-sans text-[calc(var(--s)*44)] leading-none font-normal tracking-normal text-white">
                    {count.value}
                  </b>
                  {count.label}
                </div>
              ))}
            </ScrollReveal>
          ) : null}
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
