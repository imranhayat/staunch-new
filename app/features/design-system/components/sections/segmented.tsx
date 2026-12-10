import { useState } from 'react';

import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { LayoutGridIcon, ListIcon } from '@/shared/ui/icons';
import { Segmented, SegmentedItem } from '@/shared/ui/segmented';

type Size = 'sm' | 'default' | 'lg';

function PeriodSegmented({
  disabledWeek = false,
  label,
  selected,
  size,
}: {
  disabledWeek?: boolean;
  label: string;
  selected: string;
  size?: Size;
}) {
  return (
    <Segmented aria-label={label} roving={false} size={size} value={selected}>
      <SegmentedItem value="day">Day</SegmentedItem>
      <SegmentedItem disabled={disabledWeek} value="week">
        Week
      </SegmentedItem>
      <SegmentedItem value="month">Month</SegmentedItem>
    </Segmented>
  );
}

function ViewSegmented({ size }: { size?: Size }) {
  return (
    <Segmented aria-label="View" iconOnly roving={false} size={size} value="list">
      <SegmentedItem aria-label="List" leftIcon={<ListIcon />} value="list" />
      <SegmentedItem aria-label="Grid" leftIcon={<LayoutGridIcon />} value="grid" />
    </Segmented>
  );
}

function InteractiveExample() {
  const [value, setValue] = useState('overview');

  return (
    <Segmented aria-label="Record sections" onValueChange={setValue} value={value}>
      <SegmentedItem value="overview">Overview</SegmentedItem>
      <SegmentedItem value="requests">Requests</SegmentedItem>
      <SegmentedItem value="documents">Documents</SegmentedItem>
    </Segmented>
  );
}

export function SegmentedDemo() {
  return (
    <ComponentSection
      description="Pick one of two to five options that change a view or setting at once. A grey pill track with a white thumb; radio semantics. Use tabs to switch panels and filter chips to filter a list."
      id="segmented"
      title="Segmented"
    >
      <Example description="Track 40, 32 and 48; segments are 8px shorter." title="Sizes">
        <DsCase id="Segmented-md">
          <PeriodSegmented label="Period" selected="day" />
        </DsCase>
        <DsCase id="Segmented-sm">
          <PeriodSegmented label="Period, small" selected="week" size="sm" />
        </DsCase>
        <DsCase id="Segmented-lg">
          <PeriodSegmented label="Period, large" selected="month" size="lg" />
        </DsCase>
      </Example>

      <Example description="Square segments; every segment needs an aria-label." title="Icon only">
        <DsCase id="Segmented-icons-sm">
          <ViewSegmented size="sm" />
        </DsCase>
        <DsCase id="Segmented-icons-md">
          <ViewSegmented />
        </DsCase>
      </Example>

      <Example description="Full width, equal segments." title="Block">
        <DsCase id="Segmented-block">
          <div className="w-[320px]">
            <Segmented aria-label="Billing period" block roving={false} value="monthly">
              <SegmentedItem value="monthly">Monthly</SegmentedItem>
              <SegmentedItem value="yearly">Yearly</SegmentedItem>
            </Segmented>
          </div>
        </DsCase>
      </Example>

      <Example title="Disabled">
        <DsCase id="Segmented-disabled">
          <PeriodSegmented disabledWeek label="Period, one disabled" selected="day" />
        </DsCase>
        <DsCase id="Segmented-selected-disabled">
          <Segmented aria-label="Period, selected disabled" roving={false} value="day">
            <SegmentedItem disabled value="day">
              Day
            </SegmentedItem>
            <SegmentedItem disabled value="week">
              Week
            </SegmentedItem>
            <SegmentedItem disabled value="month">
              Month
            </SegmentedItem>
          </Segmented>
        </DsCase>
      </Example>

      <Example description="Arrow keys, Home and End move the selection." title="Interactive">
        <InteractiveExample />
      </Example>
    </ComponentSection>
  );
}
