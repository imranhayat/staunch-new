import type { KeyboardEvent, Ref } from 'react';

import { cn } from '@/shared/lib/utils';

import type { ShowcaseTab } from '../../../healthtech-content';
import { SHOWCASE_ICONS } from './ShowcaseIcons';

interface ShowcaseTabButtonProps {
  active: boolean;
  buttonRef: Ref<HTMLButtonElement>;
  onKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => void;
  onSelect: () => void;
  panelId: string;
  tab: ShowcaseTab;
  tabId: string;
}

export function ShowcaseTabButton({
  active,
  buttonRef,
  onKeyDown,
  onSelect,
  panelId,
  tab,
  tabId,
}: ShowcaseTabButtonProps) {
  const TabIcon = SHOWCASE_ICONS[tab.icon];

  return (
    <li className="relative" role="presentation">
      <button
        aria-controls={panelId}
        aria-label={tab.label}
        aria-selected={active}
        className="group grid size-12 place-items-center rounded-md bg-white p-1.5 dark:bg-neutral-1850 focus-visible:outline-none focus-visible:shadow-focus md:size-20 md:rounded-3xl md:p-2"
        id={tabId}
        onClick={onSelect}
        onKeyDown={onKeyDown}
        ref={buttonRef}
        role="tab"
        tabIndex={active ? 0 : -1}
        type="button"
      >
        <span
          className={cn(
            'grid size-full place-items-center rounded-sm transition-colors md:rounded-xl duration-300 motion-reduce:transition-none',
            active
              ? 'bg-primary text-white'
              : 'bg-neutral-250 text-neutral-850 group-hover:bg-primary-100 dark:bg-neutral-1600 dark:text-neutral-300 dark:group-hover:bg-primary-a20',
          )}
        >
          <TabIcon className="size-5 md:size-8" />
        </span>
      </button>
    </li>
  );
}
