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

  return (
    <CaseContainer
      className={cn(
        'bg-site-bg-light text-site-cs-ink',
        compact ? 'pt-[130px] pb-10' : 'pt-[130px] pb-[80px]',
      )}
      width={compact ? 1130 : 1360}
    >
      <ScrollFillText
        activeColor={compact ? 'var(--color-site-cs-ink)' : 'var(--color-site-text-dark)'}
        as="h2"
        className={cn(
          'm-0 font-normal',
          compact
            ? 'font-site-heading text-[clamp(34px,3.9vw,56px)] leading-[1.14] font-medium tracking-[-0.02em] min-[900px]:indent-[21%]'
            : 'px-[clamp(0px,6.4vw,92px)] text-[clamp(30px,3.45vw,50px)] leading-[1.27] tracking-[-0.025em] min-[900px]:indent-[33%]',
        )}
        fillEnd={0.85}
        overlap={0}
        restColor="var(--color-site-cs-ink-fade)"
        scrollOffset={['0.25 end', '0.5 0.5']}
        softColor="var(--color-site-cs-ink-soft)"
        softFrom={softFrom}
        text={headline}
      />
      <div
        className={cn(
          'flex flex-wrap',
          compact
            ? 'mt-[85px] ml-auto max-w-[887px] justify-between gap-6'
            : 'mt-[90px] px-[clamp(0px,6.4vw,92px)]',
        )}
      >
        <div
          className={cn(
            'font-site-mono text-[11px] text-site-text-dark uppercase',
            compact
              ? 'pt-1 text-[12px]'
              : 'box-border basis-full pt-1 min-[900px]:basis-[51.8%] min-[900px]:pl-[38%]',
          )}
        >
          {label}
        </div>
        <ScrollReveal
          className={cn(
            'flex min-w-0 flex-col',
            compact
              ? 'flex-[0_1_542px] gap-6 font-site-heading text-[18px] leading-6'
              : 'max-w-[540px] flex-[1_1_300px] gap-6 text-[16px] leading-[1.5] tracking-[-0.01em] text-site-text-dark',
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
