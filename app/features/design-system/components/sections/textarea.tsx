import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { Field } from '@/shared/ui/input';
import { Label } from '@/shared/ui/label';
import { Textarea } from '@/shared/ui/textarea';

const PLACEHOLDER = 'Tell us a little about the project';
const FILLED = 'The intake form needs two new fields before the review on Friday.';

function Stage({ children, id }: { children: React.ReactNode; id: string }) {
  return (
    <DsCase id={id}>
      <div className="w-80">{children}</div>
    </DsCase>
  );
}

export function TextareaSection() {
  return (
    <ComponentSection
      id="textarea"
      title="Textarea"
      description="One element with the same box as the input: minimum height 96px, vertical resize. sm and md look the same; lg uses 16px type and 16px padding."
    >
      <Example title="Sizes" contentClassName="items-start">
        <Stage id="Field-textarea-sm">
          <Textarea aria-label="Description" placeholder={PLACEHOLDER} size="sm" />
        </Stage>
        <Stage id="Field-textarea-md">
          <Textarea aria-label="Description" placeholder={PLACEHOLDER} size="md" />
        </Stage>
        <Stage id="Field-textarea-lg">
          <Textarea aria-label="Description" placeholder={PLACEHOLDER} size="lg" />
        </Stage>
      </Example>

      <Example title="Filled, read-only, disabled" contentClassName="items-start">
        <Stage id="Field-textarea-filled">
          <Textarea aria-label="Description" defaultValue={FILLED} size="md" />
        </Stage>
        <Stage id="Field-textarea-readonly">
          <Textarea aria-label="Description" defaultValue={FILLED} readOnly size="md" />
        </Stage>
        <Stage id="Field-textarea-disabled">
          <Textarea aria-label="Description" disabled placeholder={PLACEHOLDER} size="md" />
        </Stage>
      </Example>

      <Example title="Field" contentClassName="items-start">
        <Stage id="Field-textarea-invalid">
          <Field>
            <Label bold htmlFor="ds-textarea-invalid">
              Description
            </Label>
            <Textarea
              error
              helperText="Add a short description."
              id="ds-textarea-invalid"
              size="md"
            />
          </Field>
        </Stage>
        <Stage id="Field-textarea-field">
          <Field>
            <Label bold htmlFor="ds-textarea-field" optional>
              Description
            </Label>
            <Textarea id="ds-textarea-field" placeholder={PLACEHOLDER} size="md" />
          </Field>
        </Stage>
      </Example>

      <Example
        title="Auto height"
        description="Grows with its content."
        contentClassName="items-start"
      >
        <div className="w-80">
          <Textarea aria-label="Notes" autoHeight placeholder="Type to grow" size="md" />
        </div>
      </Example>
    </ComponentSection>
  );
}
