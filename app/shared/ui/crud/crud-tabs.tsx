import { TabRow } from '@/shared/ui/tab-row';
import { TabItem, Tabs } from '@/shared/ui/tabs';

import type { CrudTab } from './types';

export type CrudTabsProps = {
  tabs: CrudTab[];
  value: string;
  onValueChange: (value: string) => void;
};

/**
 * The design's list tabs: underline tabs with a count each, over one hairline. The design's tab row is
 * 37px: the underline sits on the hairline 1px under the tab box instead of the DS row's 13px.
 */
const ROW_BASELINE_CLASS = 'pb-(--border-width)';
const INDICATOR_CLASS = 'data-selected:after:bottom-[calc(var(--border-width)*-1)]';

export function CrudTabs({ tabs, value, onValueChange }: CrudTabsProps) {
  return (
    <TabRow>
      <Tabs
        aria-label="Filter list"
        className={ROW_BASELINE_CLASS}
        onValueChange={onValueChange}
        value={value}
        variant="underline"
      >
        {tabs.map((tab) => (
          <TabItem badge={tab.count} className={INDICATOR_CLASS} key={tab.value} value={tab.value}>
            {tab.label}
          </TabItem>
        ))}
      </Tabs>
    </TabRow>
  );
}
