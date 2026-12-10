import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { TabItem, Tabs } from '@/shared/ui/tabs';

export function TabCountSection() {
  return (
    <ComponentSection
      description="The count pill inside a tab. A string or number passed as a tab's badge is drawn as one. It reads the tab's selected state, so it is shown here on real tabs."
      id="tab-count"
      title="Tab count"
    >
      <Example
        description="Pill tabs: the count is a muted pill, and turns translucent on the selected tab."
        title="Pill"
      >
        <DsCase id="TabCount-pill">
          <Tabs aria-label="Pill counts" roving={false} value="members" variant="pill">
            <TabItem badge="48" value="members">
              Members
            </TabItem>
            <TabItem badge="3" value="invitations">
              Invitations
            </TabItem>
          </Tabs>
        </DsCase>
      </Example>

      <Example
        description="Underline tabs: an 11px count with a translucent fill, tinted with the accent when selected."
        title="Underline"
      >
        <DsCase id="TabCount-underline">
          <Tabs aria-label="Underline counts" roving={false} value="all" variant="underline">
            <TabItem badge="12" value="all">
              All
            </TabItem>
            <TabItem badge="8" value="active">
              Active
            </TabItem>
          </Tabs>
        </DsCase>
        <DsCase id="TabCount-underline-wide">
          <Tabs aria-label="Wide counts" roving={false} value="all" variant="underline">
            <TabItem badge="1,284" value="all">
              All
            </TabItem>
            <TabItem badge="0" value="archived">
              Archived
            </TabItem>
          </Tabs>
        </DsCase>
      </Example>
    </ComponentSection>
  );
}
