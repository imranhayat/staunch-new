import { CalendarBlankIcon } from '@phosphor-icons/react/CalendarBlank';
import { CheckIcon } from '@phosphor-icons/react/Check';
import { clsx } from 'clsx';
import { motion } from 'motion/react';
import { useRef } from 'react';

import { cn } from '@/shared/lib/utils';

import {
  type Medication,
  MEDICATION_REORDER,
  OPPORTUNITY_DESCRIPTIONS,
  OPPORTUNITY_TITLES,
} from '../../../ai-opportunities-content';
import { OpportunityCard } from './OpportunityCard';
import { ScaledStage } from './ScaledStage';
import { useReplayCycle } from './use-replay-cycle';

const EASE = [0.22, 1, 0.36, 1] as const;

const STATUS_CLASS = {
  low: 'font-medium text-site-ai-opp-amber',
  ok: 'text-site-ai-opp-text-soft',
  reordered: 'font-medium text-site-ai-opp-green',
} as const;

function DayStrip() {
  return (
    <ul className="flex justify-between">
      {MEDICATION_REORDER.days.map((day) => {
        const selected = day.date === MEDICATION_REORDER.selectedDate;
        return (
          <li
            aria-current={selected ? 'date' : undefined}
            className={cn(
              'flex h-[31px] w-[26.9px] flex-col overflow-hidden rounded-[9.3px]',
              selected ? 'bg-site-ai-opp-day-selected text-site-ai-opp-ink' : 'bg-site-ai-opp-chip',
            )}
            key={day.date}
          >
            <span
              className={cn(
                'flex h-[11px] items-center justify-center text-[8.3px]',
                selected
                  ? 'bg-site-ai-opp-ink text-site-ai-opp-text-strong'
                  : 'bg-site-ai-opp-med-row-active text-site-ai-opp-text-muted',
              )}
            >
              {day.weekday}
            </span>
            <span
              className={clsx(
                'flex flex-1 items-center justify-center text-[11.4px] font-medium',
                !selected && 'text-site-ai-opp-text-strong',
              )}
            >
              {day.date}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

function MedicationRow({
  index,
  medication,
  play,
  reduced,
}: {
  index: number;
  medication: Medication;
  play: boolean;
  reduced: boolean;
}) {
  const low = medication.status === 'low';
  return (
    <motion.li
      animate={play ? { opacity: 1, x: 0 } : { opacity: 0, x: 24 }}
      className={cn(
        'flex h-[43.1px] items-center gap-[8.3px] rounded-[11.4px] border px-[7.3px]',
        low
          ? 'border-site-ai-opp-med-row-active-stroke bg-site-ai-opp-med-row-active'
          : 'border-site-ai-opp-med-row-stroke bg-site-ai-opp-med-row',
      )}
      initial={reduced ? false : { opacity: 0, x: 24 }}
      transition={{ delay: reduced ? 0 : 0.2 + index * 0.18, duration: 0.6, ease: EASE }}
    >
      <span
        className={cn(
          'size-[26.9px] shrink-0 overflow-hidden rounded-[8.3px]',
          low ? 'bg-site-ai-opp-med-tile-active' : 'bg-site-ai-opp-med-tile',
        )}
      >
        <img
          alt=""
          className="size-full object-cover"
          height={72}
          loading="lazy"
          src={medication.image}
          width={72}
        />
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-px">
        <span className="text-[12px]/[14.5px] font-medium">{medication.name}</span>
        <span className="text-[9.9px]/[12px] text-site-ai-opp-text-muted">{medication.dose}</span>
      </span>
      <span
        className={clsx(
          'flex items-center gap-1 text-[9.9px]/[12px]',
          STATUS_CLASS[medication.status],
        )}
      >
        {medication.status === 'reordered' ? (
          <CheckIcon aria-hidden className="size-[10.4px]" weight="bold" />
        ) : null}
        {medication.statusLabel}
      </span>
    </motion.li>
  );
}

function ReorderBar({ active, reduced }: { active: boolean; reduced: boolean }) {
  const { cta, eyebrow, question } = MEDICATION_REORDER.reorder;
  return (
    <div className="flex h-[45.7px] items-center justify-between gap-3 rounded-[14.5px] border border-site-ai-opp-reorder-stroke bg-site-ai-opp-reorder-bg py-2 pr-2 pl-3 text-site-ai-opp-ink shadow-site-ai-opp-reorder">
      <div className="flex flex-col gap-px">
        <span className="text-[9.3px]/[11.3px] text-site-ai-opp-ink/60">{eyebrow}</span>
        <span className="text-[12px]/[14.5px] font-medium">{question}</span>
      </div>
      <div className="relative">
        {reduced ? null : (
          <motion.span
            animate={active ? { opacity: [0.45, 0], scale: [1, 1.22] } : { opacity: 0 }}
            aria-hidden
            className="absolute inset-0 rounded-[10.4px] bg-site-brand"
            initial={{ opacity: 0 }}
            transition={{ duration: 1.8, ease: 'easeOut', repeat: Infinity, repeatDelay: 0.8 }}
          />
        )}
        <span className="relative flex h-[27.5px] items-center rounded-[10.4px] bg-gradient-to-b from-site-brand-lighter to-site-brand px-3 text-[10.9px]/[13.2px] font-semibold text-fg-inverse">
          {cta}
        </span>
      </div>
    </div>
  );
}

function MedicationPanel() {
  const ref = useRef<HTMLDivElement>(null);
  const { active, cycle, play, reduced } = useReplayCycle(ref);

  return (
    <div
      className="flex size-full gap-[21.8px] rounded-[18.7px] border border-site-ai-opp-panel-stroke bg-site-ai-opp-panel p-[14.5px] font-site-heading"
      ref={ref}
    >
      <div className="flex w-[250px] shrink-0 flex-col gap-[13.8px]">
        <div className="flex h-[18px] items-center justify-between">
          <span className="text-[14.5px]/[17.6px] font-medium">{MEDICATION_REORDER.dateLabel}</span>
          <CalendarBlankIcon aria-hidden className="size-[15.5px]" weight="regular" />
        </div>
        <DayStrip />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-2.5">
        <ul className="flex flex-col gap-[6.2px]" key={cycle}>
          {MEDICATION_REORDER.medications.map((medication, index) => (
            <MedicationRow
              index={index}
              key={medication.name}
              medication={medication}
              play={play}
              reduced={reduced}
            />
          ))}
        </ul>
        <ReorderBar active={active} reduced={reduced} />
      </div>
    </div>
  );
}

export function MedicationCard({ delay }: { delay?: number }) {
  return (
    <OpportunityCard
      articleClassName="max-sm:aspect-[9/5]"
      delay={delay}
      description={OPPORTUNITY_DESCRIPTIONS.medication}
      shape="banner"
      title={OPPORTUNITY_TITLES.medication}
      visual={
        <ScaledStage height={228} width={694}>
          <MedicationPanel />
        </ScaledStage>
      }
    />
  );
}
