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
  low: 'font-medium text-warning-250',
  ok: 'text-white-a60',
  reordered: 'font-medium text-success-350',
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
              'flex h-control-sm w-7 flex-col overflow-hidden rounded-sm',
              selected ? 'bg-white-a95 text-neutral-1850' : 'bg-white-a06',
            )}
            key={day.date}
          >
            <span
              className={cn(
                'flex h-icon-xs items-center justify-center text-xxs',
                selected ? 'bg-neutral-1850 text-white-a85' : 'bg-white-a10 text-white-a55',
              )}
            >
              {day.weekday}
            </span>
            <span
              className={clsx(
                'flex flex-1 items-center justify-center text-body-sm font-medium',
                !selected && 'text-white-a85',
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
        'flex h-hit-min items-center gap-2 rounded-md border px-2',
        low ? 'border-white-a25 bg-white-a10' : 'border-white-a10 bg-white-a06',
      )}
      initial={reduced ? false : { opacity: 0, x: 24 }}
      transition={{ delay: reduced ? 0 : 0.2 + index * 0.18, duration: 0.6, ease: EASE }}
    >
      <span
        className={cn(
          'size-7 shrink-0 overflow-hidden rounded-sm',
          low ? 'bg-white-a10' : 'bg-white-a10',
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
        <span className="text-body-sm/3.5 font-medium">{medication.name}</span>
        <span className="text-xxs/3 text-white-a55">{medication.dose}</span>
      </span>
      <span className={clsx('flex items-center gap-1 text-xxs/3', STATUS_CLASS[medication.status])}>
        {medication.status === 'reordered' ? (
          <CheckIcon aria-hidden className="size-icon-xs" weight="bold" />
        ) : null}
        {medication.statusLabel}
      </span>
    </motion.li>
  );
}

function ReorderBar({ active, reduced }: { active: boolean; reduced: boolean }) {
  const { cta, eyebrow, question } = MEDICATION_REORDER.reorder;
  return (
    <div className="flex h-hit-min items-center justify-between gap-3 rounded-lg border border-white-a60 bg-neutral-100 py-2 pr-2 pl-3 text-neutral-1850 shadow-drag">
      <div className="flex flex-col gap-px">
        <span className="text-xxs/3 text-neutral-1850/60">{eyebrow}</span>
        <span className="text-body-sm/3.5 font-medium">{question}</span>
      </div>
      <div className="relative">
        {reduced ? null : (
          <motion.span
            animate={active ? { opacity: [0.45, 0], scale: [1, 1.22] } : { opacity: 0 }}
            aria-hidden
            className="absolute inset-0 rounded-md bg-primary"
            initial={{ opacity: 0 }}
            transition={{ duration: 1.8, ease: 'easeOut', repeat: Infinity, repeatDelay: 0.8 }}
          />
        )}
        <span className="relative flex h-7 items-center rounded-md bg-gradient-to-b from-primary-light to-primary px-3 text-xxs/3.5 font-semibold text-fg-inverse">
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
      className="flex size-full gap-5 rounded-xl border border-white-a14 bg-white-a06 p-3.5 font-display"
      ref={ref}
    >
      <div className="flex w-63 shrink-0 flex-col gap-3.5">
        <div className="flex h-icon-md items-center justify-between">
          <span className="text-body-base/4 font-medium">{MEDICATION_REORDER.dateLabel}</span>
          <CalendarBlankIcon aria-hidden className="size-icon-sm" weight="regular" />
        </div>
        <DayStrip />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-2.5">
        <ul className="flex flex-col gap-1.5" key={cycle}>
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
