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
      className={cn(
        'min-w-0 sm:flex sm:flex-col sm:justify-end sm:overflow-hidden sm:border-l sm:border-white-a25 sm:pb-8 sm:first:border-l-0',
        active ? 'sm:flex-1 sm:basis-0' : 'sm:shrink-0 sm:grow-0 sm:basis-14',
      )}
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
          'w-full cursor-pointer border-t border-white-a25 px-6 py-4 text-left font-display text-h4 font-medium outline-none focus-visible:shadow-focus-inset sm:w-auto sm:max-w-full sm:border-t-0 sm:py-0',
          active
            ? 'sm:px-4 sm:whitespace-normal lg:px-7 lg:whitespace-nowrap'
            : 'max-sm:opacity-60 sm:mr-auto sm:ml-auto sm:px-2.5 lg:px-0 sm:[writing-mode:vertical-rl] sm:rotate-180',
        )}
        id={buttonId}
        onKeyDown={onKeyDown}
        ref={buttonRef}
        type="button"
      >
        {industry.title}
      </button>
      <HeightCollapse aria-labelledby={buttonId} id={panelId} open={active} role="region">
        <p className="min-w-0 px-6 pt-3 pb-4 text-body-base sm:max-lg:w-auto sm:max-w-full sm:px-4 sm:pb-0 sm:max-1440:text-body-lg lg:max-w-none lg:px-7 lg:max-1440:w-144 1440:w-176 1440:text-heading-sm 1920:w-192 1920:text-heading-md">
          {industry.description}
        </p>
      </HeightCollapse>
    </div>
  );
}
