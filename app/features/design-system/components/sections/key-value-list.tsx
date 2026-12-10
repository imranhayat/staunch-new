import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { KeyValueList } from '@/shared/ui/key-value-list';

export function KeyValueListSection() {
  return (
    <ComponentSection
      description="Terms and details in a two-column definition list. Terms are muted, details are default text and wrap anywhere."
      id="key-value-list"
      title="Key value list"
    >
      <Example contentClassName="items-start" title="Default">
        <DsCase id="KeyValueList-default">
          <KeyValueList
            className="w-105"
            items={[
              { label: 'Date of birth', value: 'Mar 14, 1988' },
              { label: 'Insurance', value: 'Blue Cross PPO' },
              { label: 'Primary provider', value: 'Dr. Alan Whitfield' },
            ]}
          />
        </DsCase>
      </Example>

      <Example
        contentClassName="items-start"
        description="A long value wraps inside its column."
        title="Long value"
      >
        <DsCase id="KeyValueList-wrap">
          <KeyValueList
            className="w-105"
            items={[
              { label: 'Email', value: 'alan.whitfield.referrals@gulfcoastpaincare.example.com' },
              { label: 'Address', value: '1200 Magazine Street, Suite 400, New Orleans, LA 70130' },
            ]}
          />
        </DsCase>
      </Example>
    </ComponentSection>
  );
}
