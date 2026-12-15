import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { Checkbox } from '@/shared/ui/checkbox';

const LABEL = 'Send me product updates';
const DESC = 'At most one email a month.';

export function CheckboxSection() {
  return (
    <ComponentSection
      id="checkbox"
      title="Checkbox"
      description="18px box with 8px radius. Hover fills the box with bg-primary-subtle and a purple edge; checked and indeterminate are solid bg-fg-primary with a white mark; invalid turns the edge danger (and shakes once)."
    >
      <Example title="States" contentClassName="items-start gap-8">
        <DsCase id="CheckboxRadio-check-off">
          <Checkbox>{LABEL}</Checkbox>
        </DsCase>
        <DsCase id="CheckboxRadio-check-on">
          <Checkbox defaultChecked>{LABEL}</Checkbox>
        </DsCase>
        <DsCase id="CheckboxRadio-check-indeterminate">
          <Checkbox checked="indeterminate">Select all patients</Checkbox>
        </DsCase>
      </Example>

      <Example title="With help text" contentClassName="items-start gap-8">
        <DsCase id="CheckboxRadio-check-desc">
          <Checkbox description={DESC}>{LABEL}</Checkbox>
        </DsCase>
        <DsCase id="CheckboxRadio-check-desc-on">
          <Checkbox defaultChecked description={DESC}>
            {LABEL}
          </Checkbox>
        </DsCase>
      </Example>

      <Example title="Disabled" contentClassName="items-start gap-8">
        <DsCase id="CheckboxRadio-check-disabled">
          <Checkbox description={DESC} disabled>
            {LABEL}
          </Checkbox>
        </DsCase>
        <DsCase id="CheckboxRadio-check-disabled-on">
          <Checkbox defaultChecked disabled>
            {LABEL}
          </Checkbox>
        </DsCase>
      </Example>

      <Example title="Invalid" contentClassName="items-start gap-8">
        <DsCase id="CheckboxRadio-check-invalid">
          <Checkbox error>I accept the terms</Checkbox>
        </DsCase>
        <DsCase id="CheckboxRadio-check-invalid-on">
          <Checkbox defaultChecked error>
            I accept the terms
          </Checkbox>
        </DsCase>
      </Example>

      <Example
        title="Message and optional marker"
        description="Helper text, error message, required and optional markers."
        contentClassName="items-start gap-8"
      >
        <Checkbox helperIcon={null} helperText="You can change this later.">
          Share my progress
        </Checkbox>
        <Checkbox error helperText="Accept the terms to continue." required>
          I accept the terms
        </Checkbox>
        <Checkbox optional>Subscribe to the newsletter</Checkbox>
      </Example>
    </ComponentSection>
  );
}
