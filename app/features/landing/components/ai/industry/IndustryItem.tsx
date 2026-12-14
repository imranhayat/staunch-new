import type { KeyboardEvent } from 'react';

import { cn } from '@/shared/lib/utils';
import { HeightCollapse } from '@/shared/motion/reveal';

import type { AiIndustry } from '../../../ai-industry-content';

interface IndustryItemProps {
  active: boolean;
  industry: AiIndustry;
  onKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => void;
  onSelect: () => void;
  panelId: string;
  /** Receives the title button so the section can move focus with the arrow keys. */
  buttonRef: (node: HTMLButtonElement | null) => void;
  buttonId: string;
}

/**
 * One industry. On desktop it is a column: the active one is wide with its title and description at
 * the bottom, the others fold into a narrow strip with a vertical label. On phones the items stack.
 */
export function IndustryItem({
  active,
  buttonId,
  buttonRef,
  industry,
  onKeyDown,
  onSelect,
  panelId,
}: IndustryItemProps) {
  return (
    <div
      className="min-w-0 md:flex md:flex-col md:justify-end md:overflow-hidden md:border-l md:border-site-ai-industry-divider md:pb-8 md:first:border-l-0"
      onClick={onSelect}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') onSelect();
      }}
      role="presentation"
    >
      <button
        aria-controls={panelId}
        aria-expanded={active}
        className={cn(
          'w-full cursor-pointer border-t border-site-ai-industry-divider px-6 py-4 text-left font-site-heading text-site-ai-tab font-medium outline-none focus-visible:shadow-[inset_0_0_0_3px_var(--ring-focus)] md:w-auto md:border-t-0 md:py-0',
          active
            ? 'md:px-7 md:whitespace-nowrap'
            : 'max-md:opacity-60 md:mr-auto md:ml-auto md:px-0 md:text-base/5 md:[writing-mode:vertical-rl] md:rotate-180',
        )}
        id={buttonId}
        onKeyDown={onKeyDown}
        ref={buttonRef}
        type="button"
      >
        {industry.title}
      </button>
      <HeightCollapse aria-labelledby={buttonId} id={panelId} open={active} role="region">
        <p className="px-6 pt-3 pb-4 text-site-ai-tab-copy md:w-[576px] md:px-7 md:pb-0">
          {industry.description}
        </p>
      </HeightCollapse>
    </div>
  );
}
