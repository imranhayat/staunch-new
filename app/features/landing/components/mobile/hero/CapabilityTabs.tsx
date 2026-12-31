import { BellRingingIcon } from '@phosphor-icons/react/BellRinging';
import { CloudArrowDownIcon } from '@phosphor-icons/react/CloudArrowDown';
import { HandTapIcon } from '@phosphor-icons/react/HandTap';
import type { Icon } from '@phosphor-icons/react/lib';
import { PlugsConnectedIcon } from '@phosphor-icons/react/PlugsConnected';
import { ShieldCheckIcon } from '@phosphor-icons/react/ShieldCheck';
import type { KeyboardEvent } from 'react';

import { cn } from '@/shared/lib/utils';

import { MOBILE_TABS, type MobileTabKey } from '../../../mobile-content';

const ICONS: Record<MobileTabKey, Icon> = {
  api: PlugsConnectedIcon,
  offline: CloudArrowDownIcon,
  perm: ShieldCheckIcon,
  push: BellRingingIcon,
  touch: HandTapIcon,
};

const STEP: Record<string, number> = { ArrowDown: 1, ArrowLeft: -1, ArrowRight: 1, ArrowUp: -1 };

interface CapabilityTabsProps {
  onSelect: (key: MobileTabKey) => void;
  selected: MobileTabKey;
}

/** The five capabilities as a tab list; arrow keys move between them and the phone shows the chosen one. */
export function CapabilityTabs({ onSelect, selected }: CapabilityTabsProps) {
  const move = (event: KeyboardEvent) => {
    const step = STEP[event.key];
    if (!step) return;
    event.preventDefault();
    const index = MOBILE_TABS.findIndex((tab) => tab.key === selected);
    const next = MOBILE_TABS[(index + step + MOBILE_TABS.length) % MOBILE_TABS.length].key;
    onSelect(next);
    document.getElementById(`mobile-tab-${next}`)?.focus();
  };

  return (
    <div className="min-w-0">
      <p
        className="mb-3 text-body-sm tracking-wider text-neutral-850 uppercase dark:text-neutral-400"
        id="mobile-caps"
      >
        Capabilities
      </p>
      <div
        aria-labelledby="mobile-caps"
        aria-orientation="vertical"
        className="flex gap-1 overflow-x-auto pb-1 md:flex-col md:overflow-visible md:pb-0"
        onKeyDown={move}
        role="tablist"
        tabIndex={-1}
      >
        {MOBILE_TABS.map((tab) => {
          const on = tab.key === selected;
          const TabIcon = ICONS[tab.key];
          return (
            <button
              aria-controls="mobile-screen"
              aria-selected={on}
              className={cn(
                'flex w-55 flex-none gap-3 rounded-xl border border-transparent p-3 text-left focus-visible:shadow-focus focus-visible:outline-none md:w-auto',
                on
                  ? 'border-neutral-2200-a10 bg-neutral-2200-a04 dark:border-white-a10 dark:bg-white-a05'
                  : 'hover:bg-neutral-2200-a04 dark:hover:bg-white-a05',
              )}
              id={`mobile-tab-${tab.key}`}
              key={tab.key}
              onClick={() => onSelect(tab.key)}
              role="tab"
              tabIndex={on ? 0 : -1}
              type="button"
            >
              <TabIcon
                aria-hidden
                className={cn('mt-0.5 flex-none', on && 'text-(--mobile-accent)')}
                size={22}
                weight="duotone"
              />
              <span>
                <span className="block text-body-lg leading-6 font-medium">{tab.title}</span>
                <span className="block text-body-base leading-5 text-neutral-850 dark:text-neutral-400">
                  {tab.description}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
