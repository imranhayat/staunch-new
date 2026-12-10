import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { Checkbox } from '@/shared/ui/checkbox';
import { Label } from '@/shared/ui/label';

export function LabelSection() {
  return (
    <ComponentSection
      id="label"
      title="Label"
      description="Field label in label-base. A required field carries the red asterisk; an optional one carries (optional) in body-sm secondary, 4px after the text. Never both on one label."
    >
      <Example title="Markers" contentClassName="items-start gap-12">
        <Label bold htmlFor="ds-label-plain">
          Work email
        </Label>
        <Label bold htmlFor="ds-label-required" required>
          Work email
        </Label>
        <Label bold htmlFor="ds-label-optional" optional>
          Work email
        </Label>
        <Label bold hint htmlFor="ds-label-hint" optional>
          Work email
        </Label>
      </Example>

      <Example
        title="Description"
        description="Secondary text under the label; horizontal puts it on the same line."
        contentClassName="items-start gap-12"
      >
        <Label bold description="Description text" htmlFor="ds-label-desc">
          Label
        </Label>
        <Label
          className="w-60"
          description="Description text"
          direction="horizontal"
          htmlFor="ds-label-horizontal"
          required
        >
          Label
        </Label>
      </Example>

      <Example
        title="Group label"
        description="The optional marker also labels a checkbox, radio or chip group (legend)."
        contentClassName="items-start"
      >
        <DsCase id="Field-fieldset-optional">
          <div className="w-80">
            <fieldset className="m-0 flex min-w-0 flex-col gap-1 border-0 p-0">
              <Label bold as="legend" className="mb-0.5 p-0" optional>
                Preferred contact
              </Label>
              <div className="flex flex-col gap-3">
                <Checkbox>Email</Checkbox>
                <Checkbox>Phone</Checkbox>
              </div>
            </fieldset>
          </div>
        </DsCase>
      </Example>
    </ComponentSection>
  );
}
