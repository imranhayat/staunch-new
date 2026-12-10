import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { Button } from '@/shared/ui/button';
import { FilterIcon } from '@/shared/ui/icons';
import {
  TabRow,
  tabRowFilterButtonClass,
  TabRowFilterGroup,
  TabRowFilters,
} from '@/shared/ui/tab-row';
import { TabItem, Tabs } from '@/shared/ui/tabs';

function ViewTabs() {
  return (
    <Tabs aria-label="Directory views" roving={false} value="all" variant="underline">
      <TabItem badge="12" value="all">
        All
      </TabItem>
      <TabItem badge="8" value="active">
        Active
      </TabItem>
    </Tabs>
  );
}

function RowFilters() {
  return (
    <TabRowFilters>
      <TabRowFilterGroup>
        <Button size="sm" variant="secondary">
          Status
        </Button>
        <Button size="sm" variant="secondary">
          Owner
        </Button>
      </TabRowFilterGroup>
      <Button className={tabRowFilterButtonClass} size="sm" variant="secondary">
        <FilterIcon />
        Filters
      </Button>
    </TabRowFilters>
  );
}

export function TabRowSection() {
  return (
    <ComponentSection
      description="Underline tabs on the left, filters on the right, over one hairline. While an ancestor carries data-detail=open (the detail canvas) the tabs close up and the filters fold into one button."
      id="tab-row"
      title="Tab row"
    >
      <Example
        contentClassName="flex-col items-start"
        description="Filter group visible, the folded button hidden."
        title="Tabs with filters"
      >
        <DsCase id="TabRow-filters">
          <div className="w-190">
            <TabRow>
              <ViewTabs />
              <RowFilters />
            </TabRow>
          </div>
        </DsCase>
        <DsCase id="TabRow-tabs-only">
          <div className="w-190">
            <TabRow>
              <ViewTabs />
            </TabRow>
          </div>
        </DsCase>
      </Example>

      <Example
        contentClassName="flex-col items-start"
        description="Inside data-detail=open the filter group hides and the Filters button takes its place."
        title="Detail open"
      >
        <DsCase id="TabRow-detail-open">
          <div className="w-190" data-detail="open">
            <TabRow>
              <ViewTabs />
              <RowFilters />
            </TabRow>
          </div>
        </DsCase>
      </Example>
    </ComponentSection>
  );
}
