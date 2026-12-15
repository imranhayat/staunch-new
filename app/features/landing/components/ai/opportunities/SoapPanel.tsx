import { CheckIcon } from '@phosphor-icons/react/Check';
import { MicrophoneIcon } from '@phosphor-icons/react/Microphone';
import { motion } from 'motion/react';
import { useRef } from 'react';

import { cn } from '@/shared/lib/utils';

import { SOAP_NOTE, type SoapRow } from '../../../ai-opportunities-content';
import { useReplayCycle } from './use-replay-cycle';

const REPLAY_MS = 7000;
const ROW_STAGGER = 0.32;
const EASE = [0.22, 1, 0.36, 1] as const;

function CountPill({ filled, value }: { filled?: boolean; value: number }) {
  return (
    <span className="flex h-control-sm items-center gap-2 rounded-lg bg-white-a06 px-3 text-body-lg text-white-a70">
      <span
        aria-hidden
        className={cn('size-3 rounded-full border border-white-a70', filled && 'bg-white-a70')}
      />
      {value}
    </span>
  );
}

function StatusCircle({ done }: { done: boolean }) {
  return done ? (
    <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-primary-light to-primary text-fg-inverse shadow-glow">
      <CheckIcon aria-hidden className="size-icon-xs" weight="bold" />
    </span>
  ) : (
    <span aria-hidden className="size-7 shrink-0 rounded-full border-2 border-white-a50" />
  );
}

function SoapRowItem({
  index,
  play,
  reduced,
  row,
}: {
  index: number;
  play: boolean;
  reduced: boolean;
  row: SoapRow;
}) {
  return (
    <motion.li
      animate={play ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
      className="flex h-control-xl items-center gap-3.5 rounded-md border border-white-a10 bg-white-a10 px-3.5"
      initial={reduced ? false : { opacity: 0, y: 8 }}
      transition={{ delay: reduced ? 0 : 0.3 + index * ROW_STAGGER, duration: 0.5, ease: EASE }}
    >
      <StatusCircle done={row.done} />
      <span className="text-body-lg font-medium">{row.label}</span>
      <span className="text-body-lg text-white-a55">{row.value}</span>
    </motion.li>
  );
}

export function SoapPanel() {
  const ref = useRef<HTMLDivElement>(null);
  const { cycle, play, reduced } = useReplayCycle(ref, REPLAY_MS);
  const fillDelay = 0.3 + SOAP_NOTE.rows.length * ROW_STAGGER;

  return (
    <div
      className="flex size-full flex-col gap-4 rounded-2xl border border-white-a14 bg-white-a06 p-6 font-display"
      ref={ref}
    >
      <div className="flex h-control-md items-center gap-3.5">
        <span className="flex size-control-md items-center justify-center rounded-md bg-white-a10">
          <MicrophoneIcon aria-hidden className="size-icon-lg" weight="regular" />
        </span>
        <span className="text-heading-md font-medium">{SOAP_NOTE.title}</span>
        <div className="ml-auto flex gap-2">
          <CountPill value={SOAP_NOTE.openCount} />
          <CountPill filled value={SOAP_NOTE.doneCount} />
        </div>
      </div>
      <ul className="flex flex-col gap-2.5" key={cycle}>
        {SOAP_NOTE.rows.map((row, index) => (
          <SoapRowItem index={index} key={row.label} play={play} reduced={reduced} row={row} />
        ))}
      </ul>
      <div className="flex flex-col gap-2.5">
        <div className="flex justify-between font-label text-body-sm text-white-a60">
          <span className="tracking-wide">{SOAP_NOTE.completedLabel}</span>
          <span>{SOAP_NOTE.percent}%</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-xs bg-white-a14">
          <motion.div
            animate={{ scaleX: play ? 1 : 0 }}
            className="h-full origin-left rounded-xs bg-white-a95"
            initial={reduced ? false : { scaleX: 0 }}
            key={cycle}
            style={{ width: `${SOAP_NOTE.percent}%` }}
            transition={{ delay: reduced ? 0 : fillDelay, duration: 1, ease: EASE }}
          />
        </div>
      </div>
    </div>
  );
}
