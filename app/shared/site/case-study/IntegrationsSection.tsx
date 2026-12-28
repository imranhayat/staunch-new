import { cn } from '@/shared/lib/utils';
import { type ConnectedCardItem, ConnectedCards } from '@/shared/motion/loop/connected-cards';
import { ScrollReveal } from '@/shared/motion/scroll/scroll-reveal';

import { CaseTag } from './CaseTag';

export type IntegrationGroup = {
  items: readonly ConnectedCardItem[];
  title: string;
};

export type IntegrationsSectionProps = {
  /** Accent of the dashed line and card highlights; lime unless the case study has its own colour. */
  accent?: 'blue' | 'lime';
  /** Brand tag above the heading; leave out for none. */
  pill?: string;
  title: string;
  intro: string;
  /** Big numbers under the intro, e.g. `8` integrations. */
  counts: readonly { label: string; value: string }[];
  groups: readonly IntegrationGroup[];
};

function GroupTitle({ children }: { children: string }) {
  return (
    <ScrollReveal range={[0, 0.55]}>
      <CaseTag>{children}</CaseTag>
    </ScrollReveal>
  );
}

/**
 * Dark Integrations panel: a sticky left column (tag, title, intro, counts) beside groups of connected cards. The whole
 * panel scales with its width (`--s`, 1 at 1440px) and falls back to one column below 900px.
 */
export function IntegrationsSection({
  accent,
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
      <div className="relative mx-auto grid w-[calc(100%-var(--page-gutter)*2)] grid-cols-1 items-start gap-y-[calc(var(--s)*50)] py-(--section-gap) [--s:calc(100cqw/1440)] max-900:[--s:max(calc(100cqw/860),--spacing(0.25))] 900:grid-cols-[calc(var(--s)*450)_1fr] 900:gap-x-[calc(var(--s)*80)]">
        <div className="900:sticky 900:top-[calc(var(--s)*120)]">
          {pill ? (
            <ScrollReveal range={[0, 0.55]}>
              <CaseTag active>{pill}</CaseTag>
            </ScrollReveal>
          ) : null}
          <ScrollReveal range={[0, 0.55]}>
            <h2
              className={cn(
                'mb-0 text-h2 font-medium text-balance',
                pill && 'mt-[calc(var(--s)*30)]',
              )}
            >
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
        <div className="flex flex-col gap-[calc(var(--s)*30)] max-900:pl-7.5">
          {groups.map((group, groupIndex) => (
            <div
              className="flex flex-col gap-[calc(var(--s)*30)] not-first:mt-[calc(var(--s)*27)]"
              key={group.title}
            >
              <GroupTitle>{group.title}</GroupTitle>
              <ConnectedCards accent={accent} items={group.items} startIndex={starts[groupIndex]} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
