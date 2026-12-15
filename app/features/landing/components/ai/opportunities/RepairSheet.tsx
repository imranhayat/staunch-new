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
    <div className="absolute top-1.5 left-31 flex h-105 w-105 flex-col overflow-hidden rounded-xl border border-neutral-200 bg-neutral-50 px-7 pt-7 shadow-neutral-50">
      <div className="flex h-control-xl items-center justify-between">
        <div className="flex items-center gap-3.5">
          <span className="flex size-control-lg items-center justify-center rounded-sm border border-neutral-200 bg-neutral-150 text-success-600">
            <FileTextIcon aria-hidden className="size-7" weight="duotone" />
          </span>
          <div className="flex flex-col gap-1.5">
            <span className="text-heading-sm font-semibold text-neutral-1550">{report.title}</span>
            <span className="text-body-base text-neutral-800">{report.label}</span>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1.5">
          <span className="text-heading-md font-semibold text-neutral-1550 tabular-nums">
            <CountUp delay={0.3} grouping prefix="$" to={total} />
          </span>
          <span className="flex items-center gap-1.5 rounded-xl bg-success-soft py-1 pr-2 pl-2 text-body-sm font-medium text-success-650">
            <span aria-hidden className="size-1.5 rounded-full bg-success-500" />
            {report.status}
          </span>
        </div>
      </div>
      <div className="mt-41 flex flex-col gap-2">
        <div className="flex justify-between text-body-base font-semibold text-neutral-800">
          <span>{columns.items}</span>
          <span>{columns.cost}</span>
        </div>
        <ul className="flex flex-col gap-2">
          {items.map((item, index) => (
            <motion.li
              animate={play ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
              className="flex justify-between text-body-lg text-neutral-1550"
              initial={reduced ? false : { opacity: 0, y: 6 }}
              key={item.label}
              transition={{ delay: reduced ? 0 : 0.9 + index * 0.25, duration: 0.5, ease: EASE }}
            >
              <span>{item.label}</span>
              <span className="font-medium">{formatAmount(item.amount)}</span>
            </motion.li>
          ))}
        </ul>
        <hr className="border-0 border-t border-neutral-200" />
        <p className="text-body-sm text-neutral-800">{note}</p>
      </div>
    </div>
  );
}
