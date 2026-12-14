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
    <span className="flex h-[31px] items-center gap-[7px] rounded-[15px] bg-site-ai-opp-chip px-3 text-site-ai-opp-17 text-site-ai-opp-text-dim">
      <span
        aria-hidden
        className={cn(
          'size-3 rounded-full border-[1.2px] border-site-ai-opp-text-dim',
          filled && 'bg-site-ai-opp-text-dim',
        )}
      />
      {value}
    </span>
  );
}

function StatusCircle({ done }: { done: boolean }) {
  return done ? (
    <span className="flex size-[27.5px] shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-site-brand-lighter to-site-brand text-fg-inverse shadow-site-ai-opp-check-glow">
      <CheckIcon aria-hidden className="size-[13px]" weight="bold" />
    </span>
  ) : (
    <span
      aria-hidden
      className="size-[27.5px] shrink-0 rounded-full border-[1.65px] border-site-ai-opp-empty-ring"
    />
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
      className="flex h-[51.7px] items-center gap-[13.75px] rounded-[13.75px] border border-site-glass-stroke bg-site-ai-opp-row px-[13.75px]"
      initial={reduced ? false : { opacity: 0, y: 8 }}
      transition={{ delay: reduced ? 0 : 0.3 + index * ROW_STAGGER, duration: 0.5, ease: EASE }}
    >
      <StatusCircle done={row.done} />
      <span className="text-site-ai-opp-17 font-medium">{row.label}</span>
      <span className="text-site-ai-opp-17 text-site-ai-opp-text-muted">{row.value}</span>
    </motion.li>
  );
}

export function SoapPanel() {
  const ref = useRef<HTMLDivElement>(null);
  const { cycle, play, reduced } = useReplayCycle(ref, REPLAY_MS);
  const fillDelay = 0.3 + SOAP_NOTE.rows.length * ROW_STAGGER;

  return (
    <div
      className="flex size-full flex-col gap-[16.5px] rounded-[24.75px] border border-site-ai-opp-panel-stroke bg-site-ai-opp-panel p-[22px] font-site-heading"
      ref={ref}
    >
      <div className="flex h-[38.5px] items-center gap-[13.75px]">
        <span className="flex size-[38.5px] items-center justify-center rounded-[11px] bg-site-ai-opp-icon-tile">
          <MicrophoneIcon aria-hidden className="size-[22px]" weight="regular" />
        </span>
        <span className="text-site-ai-opp-21 font-medium">{SOAP_NOTE.title}</span>
        <div className="ml-auto flex gap-[7.5px]">
          <CountPill value={SOAP_NOTE.openCount} />
          <CountPill filled value={SOAP_NOTE.doneCount} />
        </div>
      </div>
      <ul className="flex flex-col gap-[10.4px]" key={cycle}>
        {SOAP_NOTE.rows.map((row, index) => (
          <SoapRowItem index={index} key={row.label} play={play} reduced={reduced} row={row} />
        ))}
      </ul>
      <div className="flex flex-col gap-2.5">
        <div className="flex justify-between font-site-mono text-site-ai-opp-13 text-site-ai-opp-text-soft">
          <span className="tracking-[0.5px]">{SOAP_NOTE.completedLabel}</span>
          <span>{SOAP_NOTE.percent}%</span>
        </div>
        <div className="h-[5px] overflow-hidden rounded-[2.5px] bg-site-glass-14">
          <motion.div
            animate={{ scaleX: play ? 1 : 0 }}
            className="h-full origin-left rounded-[2.5px] bg-site-ai-opp-progress-fill"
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
