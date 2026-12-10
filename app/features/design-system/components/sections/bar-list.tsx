import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { BarList, BarRow } from '@/shared/ui/bar-list';

export function BarListSection() {
  return (
    <ComponentSection
      description="One bar per item, such as referrals per provider. The label sits left, the value right, and the bar width is the data (0 to 100)."
      id="bar-list"
      title="Bar list"
    >
      <Example
        contentClassName="block"
        description="Ranked rows, the longest bar at 100."
        title="Ranking"
      >
        <DsCase id="BarList-ranking">
          <BarList className="w-160">
            <BarRow label="Dr. Alan Whitfield" percent={100} value="38" />
            <BarRow label="Dr. Priya Nair" percent={82} value="31" />
            <BarRow label="Bayou Physical Therapy" percent={63} value="24" />
          </BarList>
        </DsCase>
      </Example>

      <Example
        contentClassName="block"
        description="Empty, half and full tracks."
        title="Bar lengths"
      >
        <DsCase id="BarList-lengths">
          <BarList className="w-160">
            <BarRow label="Empty" percent={0} value="0" />
            <BarRow label="Half" percent={50} value="19" />
            <BarRow label="Full" percent={100} value="38" />
          </BarList>
        </DsCase>
      </Example>
    </ComponentSection>
  );
}
