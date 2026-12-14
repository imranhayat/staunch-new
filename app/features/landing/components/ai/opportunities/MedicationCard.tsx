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
              'flex h-[47px] w-[34px] flex-col items-center justify-center gap-[2.6px] rounded-[11.7px]',
              selected ? 'bg-site-ai-opp-day-selected text-site-ai-opp-ink' : 'bg-site-ai-opp-chip',
            )}
            key={day.date}
          >
            <span
              className={clsx(
                'text-site-ai-opp-10p5',
                selected ? 'text-site-ai-opp-ink/60' : 'text-site-ai-opp-text-faint',
              )}
            >
              {day.weekday}
            </span>
            <span
              className={clsx(
                'text-site-ai-opp-14p5 font-medium',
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
        'flex h-[54px] items-center gap-[10.4px] rounded-[14.3px] border px-[10.4px]',
        low
          ? 'border-site-ai-opp-med-row-active-stroke bg-site-ai-opp-med-row-active'
          : 'border-site-ai-opp-med-row-stroke bg-site-ai-opp-med-row',
      )}
      initial={reduced ? false : { opacity: 0, x: 24 }}
      transition={{ delay: reduced ? 0 : 0.2 + index * 0.18, duration: 0.6, ease: EASE }}
    >
      <span
        className={cn(
          'size-[34px] shrink-0 overflow-hidden rounded-[10.4px]',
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
      <span className="flex min-w-0 flex-1 flex-col gap-[1.3px]">
        <span className="text-site-ai-opp-15 font-medium">{medication.name}</span>
        <span className="text-site-ai-opp-12p5 text-site-ai-opp-text-muted">{medication.dose}</span>
      </span>
      <span
        className={clsx(
          'flex items-center gap-[5.2px] text-site-ai-opp-12p5',
          STATUS_CLASS[medication.status],
        )}
      >
        {medication.status === 'reordered' ? (
          <CheckIcon aria-hidden className="size-[13px]" weight="bold" />
        ) : null}
        {medication.statusLabel}
      </span>
    </motion.li>
  );
}

function ReorderBar({ active, reduced }: { active: boolean; reduced: boolean }) {
  const { cta, eyebrow, question } = MEDICATION_REORDER.reorder;
  return (
    <div className="flex h-[58px] items-center justify-between gap-[15.6px] rounded-[18.2px] border border-site-ai-opp-reorder-stroke bg-site-ai-opp-reorder-bg py-[10.4px] pr-[10.4px] pl-[15.6px] text-site-ai-opp-ink shadow-site-ai-opp-reorder">
      <div className="flex flex-col gap-[1.3px]">
        <span className="text-site-ai-opp-11p7 text-site-ai-opp-ink/60">{eyebrow}</span>
        <span className="text-site-ai-opp-15 font-medium">{question}</span>
      </div>
      <div className="relative">
        {reduced ? null : (
          <motion.span
            animate={active ? { opacity: [0.45, 0], scale: [1, 1.22] } : { opacity: 0 }}
            aria-hidden
            className="absolute inset-0 rounded-[13px] bg-site-brand"
            initial={{ opacity: 0 }}
            transition={{ duration: 1.8, ease: 'easeOut', repeat: Infinity, repeatDelay: 0.8 }}
          />
        )}
        <span className="relative flex h-[35px] items-center rounded-[13px] bg-gradient-to-b from-site-brand-lighter to-site-brand px-[15.6px] text-site-ai-opp-13p7 font-semibold text-fg-inverse">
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
    <div className="flex size-full flex-col justify-end font-site-heading" ref={ref}>
      <div className="flex flex-col gap-[13px] rounded-[23.4px] border border-site-ai-opp-panel-stroke bg-site-ai-opp-panel p-[18.2px]">
        <div className="flex h-[22px] items-center justify-between">
          <span className="text-site-ai-opp-18p5 font-medium">{MEDICATION_REORDER.dateLabel}</span>
          <CalendarBlankIcon aria-hidden className="size-5" weight="regular" />
        </div>
        <DayStrip />
        <ul className="flex flex-col gap-[7.8px]" key={cycle}>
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
      className="sm:max-[1099px]:col-start-4"
      delay={delay}
      description={OPPORTUNITY_DESCRIPTIONS.medication}
      shape="tall"
      title={OPPORTUNITY_TITLES.medication}
      visual={
        <ScaledStage height={383} width={366}>
          <MedicationPanel />
        </ScaledStage>
      }
    />
  );
}
