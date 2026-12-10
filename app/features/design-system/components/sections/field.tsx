import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { Field } from '@/shared/ui/field';
import { MailIcon } from '@/shared/ui/icons';
import { Input } from '@/shared/ui/input';
import { Label } from '@/shared/ui/label';
import { Textarea } from '@/shared/ui/textarea';

function Stage({ children, id }: { children: React.ReactNode; id: string }) {
  return (
    <DsCase id={id}>
      <div className="w-80">{children}</div>
    </DsCase>
  );
}

export function FieldSection() {
  return (
    <ComponentSection
      description="A column that wraps a label, a control and its hint or error: 4px between the parts and 6px from the label to the control. It holds no state; the label, control and helper keep their own."
      id="field"
      title="Field"
    >
      <Example
        title="Label, hint, error"
        description="The error message starts with the alert icon; a hint never has one."
        contentClassName="items-start"
      >
        <Stage id="FieldWrap-hint">
          <Field>
            <Label bold htmlFor="ds-fw-hint" required>
              Work email
            </Label>
            <Input
              helperIcon={null}
              helperText="We only use this to sign you in."
              id="ds-fw-hint"
              leftIcon={<MailIcon />}
              placeholder="name@company.com"
              size="md"
              type="email"
            />
          </Field>
        </Stage>
        <Stage id="FieldWrap-error">
          <Field>
            <Label bold error htmlFor="ds-fw-error">
              Work email
            </Label>
            <Input
              defaultValue="aarav@"
              error
              helperText="Enter a valid email address."
              id="ds-fw-error"
              size="md"
              type="email"
            />
          </Field>
        </Stage>
        <Stage id="FieldWrap-optional">
          <Field>
            <Label bold htmlFor="ds-fw-optional" optional>
              Phone number
            </Label>
            <Input
              helperIcon={null}
              helperText="Used only for appointment reminders."
              id="ds-fw-optional"
              placeholder="(555) 000-0000"
              size="md"
              type="tel"
            />
          </Field>
        </Stage>
      </Example>

      <Example
        title="Control sizes"
        description="The gap is the same for every control size."
        contentClassName="items-start"
      >
        {(['sm', 'md', 'lg'] as const).map((size) => (
          <Stage id={`FieldWrap-size-${size}`} key={size}>
            <Field>
              <Label bold htmlFor={`ds-fw-size-${size}`}>
                Patient name
              </Label>
              <Input id={`ds-fw-size-${size}`} placeholder="Patient name" size={size} />
            </Field>
          </Stage>
        ))}
      </Example>

      <Example
        title="Other controls"
        description="Any control can sit in a field, here a textarea."
        contentClassName="items-start"
      >
        <Stage id="FieldWrap-textarea">
          <Field>
            <Label bold htmlFor="ds-fw-textarea">
              Notes
            </Label>
            <Textarea
              helperIcon={null}
              helperText="Visible to your team only."
              id="ds-fw-textarea"
              placeholder="Add a note"
              size="md"
            />
          </Field>
        </Stage>
      </Example>
    </ComponentSection>
  );
}
