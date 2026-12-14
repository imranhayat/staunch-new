import { motion } from 'motion/react';
import type { KeyboardEvent } from 'react';

import { cn } from '@/shared/lib/utils';
import { HeightCollapse } from '@/shared/motion/reveal';
import { useReducedMotion } from '@/shared/ui/motion';

import type { AiIndustry } from '../../../ai-industry-content';

const COLUMN = ['md:col-start-1', 'md:col-start-2', 'md:col-start-3', 'md:col-start-4'];

interface PlacementProps {
  /** Position in the full list; sets the order of the stacked mobile list. */
  position: number;
  /** Column in the visible window, or null while the industry sits outside it. */
  slot: number | null;
}

interface IndustryTabProps extends PlacementProps {
  active: boolean;
  industry: AiIndustry;
  onKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => void;
  onSelect: () => void;
  panelId: string;
  tabButtonRef: (node: HTMLButtonElement | null) => void;
  tabId: string;
}

/** The title of one industry. Pointer selection is handled by the column layer above the strip. */
export function IndustryTab({
  active,
  industry,
  onKeyDown,
  onSelect,
  panelId,
  position,
  slot,
  tabButtonRef,
  tabId,
}: IndustryTabProps) {
  const reduced = useReducedMotion();

  return (
    <motion.button
      aria-controls={panelId}
      aria-selected={active}
      className={cn(
        'cursor-pointer self-end border-t border-site-ai-industry-divider px-6 py-4 text-left font-site-heading text-site-ai-tab font-medium outline-none focus-visible:shadow-[inset_0_0_0_3px_var(--ring-focus)] md:border-t-0 md:px-7 md:py-0',
        slot === null ? 'md:hidden' : COLUMN[slot],
        active ? 'md:row-start-1' : 'md:row-start-2',
        !active && 'max-md:opacity-60',
      )}
      id={tabId}
      layout={reduced ? false : 'position'}
      onClick={onSelect}
      onFocus={onSelect}
      onKeyDown={onKeyDown}
      ref={tabButtonRef}
      role="tab"
      style={{ order: position * 2 }}
      tabIndex={active ? 0 : -1}
      type="button"
    >
      {industry.title}
    </motion.button>
  );
}

interface IndustryPanelProps extends PlacementProps {
  active: boolean;
  description: string;
  panelId: string;
  tabId: string;
}

/** Description of the active industry, aligned under its own column on desktop. */
export function IndustryPanel({
  active,
  description,
  panelId,
  position,
  slot,
  tabId,
}: IndustryPanelProps) {
  return (
    <div
      className={cn(
        'pointer-events-none px-6 md:row-start-2 md:px-7 [&>*]:pointer-events-auto',
        slot === null ? 'md:hidden' : COLUMN[slot],
      )}
      style={{ order: position * 2 + 1 }}
    >
      <HeightCollapse aria-labelledby={tabId} id={panelId} open={active} role="tabpanel">
        <p className="max-w-[303px] pt-3 pb-4 text-site-ai-tab-copy md:pb-0">{description}</p>
      </HeightCollapse>
    </div>
  );
}
