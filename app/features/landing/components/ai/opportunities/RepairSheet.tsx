import { FileTextIcon } from '@phosphor-icons/react/FileText';
import { motion } from 'motion/react';

import { CountUp } from '@/shared/motion/reveal';

import { REPAIR_ESTIMATE } from '../../../ai-opportunities-content';

const EASE = [0.22, 1, 0.36, 1] as const;

function formatAmount(amount: number) {
  return `$${amount.toLocaleString('en-US')}`;
}

interface RepairSheetProps {
  play: boolean;
  reduced: boolean;
}

/** The white inspection-report card: report summary on top, itemized costs underneath. */
export function RepairSheet({ play, reduced }: RepairSheetProps) {
  const { columns, items, note, report, total } = REPAIR_ESTIMATE;

  return (
    <div className="absolute top-[6px] left-[124px] flex h-[420px] w-[418px] flex-col overflow-hidden rounded-[19px] border border-site-ai-opp-repair-card-stroke bg-site-ai-opp-repair-card px-[26px] pt-[26px] shadow-site-ai-opp-repair-card">
      <div className="flex h-[51px] items-center justify-between">
        <div className="flex items-center gap-[13px]">
          <span className="flex size-[49px] items-center justify-center rounded-[7px] border border-site-ai-opp-repair-icon-stroke bg-site-ai-opp-repair-icon-bg text-site-ai-opp-repair-doc-stroke">
            <FileTextIcon aria-hidden className="size-[27px]" weight="duotone" />
          </span>
          <div className="flex flex-col gap-[5px]">
            <span className="text-site-ai-opp-19 font-semibold text-site-ai-opp-repair-ink">
              {report.title}
            </span>
            <span className="text-site-ai-opp-15 text-site-ai-opp-repair-muted">
              {report.label}
            </span>
          </div>
        </div>
        <div className="flex flex-col items-end gap-[5px]">
          <span className="text-site-ai-opp-21 font-semibold text-site-ai-opp-repair-ink tabular-nums">
            <CountUp delay={0.3} grouping prefix="$" to={total} />
          </span>
          <span className="flex items-center gap-[5px] rounded-[20px] bg-site-ai-opp-repair-ready-bg py-[3px] pr-2 pl-[7px] text-site-ai-opp-12 font-medium text-site-ai-opp-repair-ready-text">
            <span aria-hidden className="size-1.5 rounded-full bg-site-ai-opp-repair-ready-dot" />
            {report.status}
          </span>
        </div>
      </div>
      <div className="mt-[163px] flex flex-col gap-2">
        <div className="flex justify-between text-site-ai-opp-14 font-semibold text-site-ai-opp-repair-muted">
          <span>{columns.items}</span>
          <span>{columns.cost}</span>
        </div>
        <ul className="flex flex-col gap-2">
          {items.map((item, index) => (
            <motion.li
              animate={play ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
              className="flex justify-between text-site-ai-opp-17 text-site-ai-opp-repair-ink"
              initial={reduced ? false : { opacity: 0, y: 6 }}
              key={item.label}
              transition={{ delay: reduced ? 0 : 0.9 + index * 0.25, duration: 0.5, ease: EASE }}
            >
              <span>{item.label}</span>
              <span className="font-medium">{formatAmount(item.amount)}</span>
            </motion.li>
          ))}
        </ul>
        <hr className="border-0 border-t border-site-ai-opp-repair-divider" />
        <p className="text-site-ai-opp-13 text-site-ai-opp-repair-muted">{note}</p>
      </div>
    </div>
  );
}
