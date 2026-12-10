import { useState } from 'react';

import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { Button } from '@/shared/ui/button';
import {
  TabItem,
  TabPanel,
  TabRow,
  TabRowFilterGroup,
  TabRowFilters,
  Tabs,
} from '@/shared/ui/tabs';

function PillTabs({ label, size }: { label: string; size?: 'sm' }) {
  return (
    <Tabs aria-label={label} roving={false} size={size} value="members" variant="pill">
      <TabItem badge="48" value="members">
        Members
      </TabItem>
      <TabItem badge="3" value="invitations">
        Invitations
      </TabItem>
      <TabItem value="activity">Activity</TabItem>
      <TabItem disabled value="roles">
        Roles
      </TabItem>
    </Tabs>
  );
}

function UnderlineTabs({ label, size }: { label: string; size?: 'sm' }) {
  return (
    <Tabs aria-label={label} roving={false} size={size} value="all" variant="underline">
      <TabItem badge="12" value="all">
        All
      </TabItem>
      <TabItem badge="8" value="active">
        Active
      </TabItem>
      <TabItem value="archived">Archived</TabItem>
      {size === 'sm' ? null : (
        <TabItem disabled value="drafts">
          Drafts
        </TabItem>
      )}
    </Tabs>
  );
}

function InteractiveExample() {
  const [value, setValue] = useState('overview');

  return (
    <div className="w-full">
      <Tabs aria-label="Account" id="account-tabs" onValueChange={setValue} value={value}>
        <TabItem value="overview">Overview</TabItem>
        <TabItem badge={4} value="billing">
          Billing
        </TabItem>
        <TabItem value="security">Security</TabItem>
      </Tabs>
      <TabPanel className="pt-3" tabsId="account-tabs" value={value}>
        {value} content
      </TabPanel>
    </div>
  );
}

export function TabsDemo() {
  return (
    <ComponentSection
      description="Underline tabs switch the views of a page or list; pill tabs sit inside panels. Selected shows in fill (pill) or a 2px accent line (underline), never hue alone. Tabs sit outside cards."
      id="tabs"
      title="Tabs"
    >
      <Example
        description="Selected fills with the primary gradient; counts turn translucent."
        title="Pill"
      >
        <DsCase id="Tabs-pill-md">
          <PillTabs label="Team views" />
        </DsCase>
        <DsCase id="Tabs-pill-sm">
          <PillTabs label="Team views, small" size="sm" />
        </DsCase>
        <DsCase id="Tabs-pill-text">
          <Tabs aria-label="Plain views" roving={false} value="billing" variant="pill">
            <TabItem value="overview">Overview</TabItem>
            <TabItem value="billing">Billing</TabItem>
            <TabItem value="security">Security</TabItem>
          </Tabs>
        </DsCase>
      </Example>

      <Example
        contentClassName="flex-col items-start"
        description="Selected label in fg-default medium with a 2px accent line on the hairline."
        title="Underline"
      >
        <DsCase id="Tabs-underline">
          <div className="w-[560px]">
            <UnderlineTabs label="Directory views" />
          </div>
        </DsCase>
        <DsCase id="Tabs-underline-sm">
          <div className="w-[560px]">
            <UnderlineTabs label="Directory views, small" size="sm" />
          </div>
        </DsCase>
      </Example>

      <Example
        contentClassName="flex-col items-start"
        description="Tabs on the left, filters on the right, over one hairline. The filter button only shows while a detail canvas is open."
        title="Tab row"
      >
        <DsCase id="Tabs-row">
          <div className="w-[760px]">
            <TabRow>
              <Tabs aria-label="Directory views" roving={false} value="all" variant="underline">
                <TabItem badge="12" value="all">
                  All
                </TabItem>
                <TabItem badge="8" value="active">
                  Active
                </TabItem>
              </Tabs>
              <TabRowFilters>
                <TabRowFilterGroup>
                  <Button size="sm" variant="secondary">
                    Status
                  </Button>
                  <Button size="sm" variant="secondary">
                    Owner
                  </Button>
                </TabRowFilterGroup>
              </TabRowFilters>
            </TabRow>
          </div>
        </DsCase>
      </Example>

      <Example description="Arrow keys, Home and End move the selection." title="Interactive">
        <InteractiveExample />
      </Example>
    </ComponentSection>
  );
}
