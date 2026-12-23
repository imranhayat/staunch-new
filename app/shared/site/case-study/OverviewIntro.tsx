import { useResolvedTheme } from '@/shared/lib/theme';
import { cn } from '@/shared/lib/utils';
import { ScrollReveal } from '@/shared/motion/scroll/scroll-reveal';
import { ScrollFillText } from '@/shared/motion/text/scroll-fill-text';

import { CaseContainer } from './CaseContainer';

export type OverviewIntroProps = {
  /** The statement that fills word by word. */
  headline: string;
  /** Index of the first word of the softer second tone. */
  softFrom: number;
  label: string;
  paragraphs: readonly string[];
  /** `editorial` is the Inter layout; `compact` is the narrower Inter Tight layout. */
  variant?: 'compact' | 'editorial';
};

/** Word-fill statement with the overview label and copy underneath. */
export function OverviewIntro({
  headline,
  label,
  paragraphs,
  softFrom,
  variant = 'editorial',
}: OverviewIntroProps) {
  const compact = variant === 'compact';
  const dark = useResolvedTheme() === 'dark';
  const fill = dark
    ? {
        active: 'var(--color-white)',
        rest: 'var(--color-neutral-950)',
        soft: 'var(--color-neutral-400)',
      }
    : {
        active: compact ? 'var(--color-neutral-1600)' : 'var(--color-neutral-2200)',
        rest: 'var(--color-neutral-300)',
        soft: 'var(--color-neutral-650)',
      };

  return (
    <CaseContainer
      className={cn(
        'bg-white text-neutral-1600 dark:bg-neutral-2200 dark:text-white',
        compact ? 'pt-33 pb-10' : 'pt-33 pb-20',
      )}
      width={compact ? 1130 : 1360}
    >
      <ScrollFillText
        activeColor={fill.active}
        as="h2"
        className={cn(
          'm-0 font-normal',
          compact
            ? 'font-display text-[clamp(--spacing(9),3.9vw,--spacing(14))] leading-[1.14] font-medium tracking-[-0.02em] 900:indent-[21%]'
            : 'px-[clamp(--spacing(0),6.4vw,--spacing(23))] text-[clamp(--spacing(8),3.45vw,--spacing(13))] leading-[1.27] tracking-[-0.025em] 900:indent-[33%]',
        )}
        fillEnd={0.85}
        overlap={0}
        restColor={fill.rest}
        scrollOffset={['0.25 end', '0.5 0.5']}
        softColor={fill.soft}
        softFrom={softFrom}
        text={headline}
      />
      <div
        className={cn(
          'flex flex-wrap',
          compact
            ? 'mt-21 ml-auto max-w-222 justify-between gap-6'
            : 'mt-23 px-[clamp(--spacing(0),6.4vw,--spacing(23))]',
        )}
      >
        <div
          className={cn(
            'font-label text-body-sm text-neutral-2200 uppercase dark:text-white',
            compact
              ? 'pt-1 text-body-sm'
              : 'box-border basis-full pt-1 900:basis-[51.8%] 900:pl-[38%]',
          )}
        >
          {label}
        </div>
        <ScrollReveal
          className={cn(
            'flex min-w-0 flex-col',
            compact
              ? 'grow-0 shrink basis-136 gap-6 font-display text-heading-sm leading-6'
              : 'max-w-135 grow shrink basis-75 gap-6 text-body-lg leading-[1.5] tracking-[-0.01em] text-neutral-2200 dark:text-white',
          )}
        >
          {paragraphs.map((text) => (
            <p className="m-0" key={text.slice(0, 24)}>
              {text}
            </p>
          ))}
        </ScrollReveal>
      </div>
    </CaseContainer>
  );
}
