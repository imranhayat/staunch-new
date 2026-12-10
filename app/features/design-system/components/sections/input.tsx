import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { Button } from '@/shared/ui/button';
import { ChevronDownIcon, EyeIcon, LockIcon, MailIcon } from '@/shared/ui/icons';
import { Field, Input } from '@/shared/ui/input';
import { Label } from '@/shared/ui/label';

const SIZES = ['sm', 'md', 'lg'] as const;

function Stage({ children, id }: { children: React.ReactNode; id: string }) {
  return (
    <DsCase id={id}>
      <div className="w-80">{children}</div>
    </DsCase>
  );
}

export function InputSection() {
  return (
    <ComponentSection
      id="input"
      title="Input"
      description="A 12px-radius box that holds the real input, with an optional icon, prefix, suffix and trailing button. Sizes sm 32, md 40, lg 48. Hover steps the edge to border-strong; focus is the purple edge plus the 3px ring; an invalid field turns the edge danger, adds a 3px danger ring and shakes once (no shake under reduced motion)."
    >
      <Example title="Sizes" contentClassName="items-start">
        {SIZES.map((size) => (
          <Stage id={`Field-input-${size}`} key={size}>
            <Input aria-label="Patient name" placeholder="Patient name" size={size} />
          </Stage>
        ))}
      </Example>

      <Example
        title="States"
        description="Hover and focus are forced here with the same variables the live states set."
        contentClassName="items-start"
      >
        <Stage id="Field-input-default">
          <Input aria-label="Full name" placeholder="Enter your name" size="md" />
        </Stage>
        <Stage id="Field-input-hover">
          <Input
            aria-label="Full name"
            className="[--bd-hover:var(--border-strong)]"
            placeholder="Enter your name"
            size="md"
          />
        </Stage>
        <Stage id="Field-input-focus">
          <Input
            aria-label="Full name"
            className="[--bd-focus:var(--border-focus)] [--sh-focus:var(--shadow-focus)]"
            placeholder="Enter your name"
            size="md"
          />
        </Stage>
      </Example>

      <Example title="Filled" contentClassName="items-start">
        <Stage id="Field-input-filled">
          <Input aria-label="Patient name" defaultValue="Aarav Mehta" size="md" />
        </Stage>
      </Example>

      <Example
        title="Leading icon"
        description="Icon 16px at sm, 20px at md and lg."
        contentClassName="items-start"
      >
        {SIZES.map((size) => (
          <Stage id={`Field-input-icon-${size}`} key={size}>
            <Input
              aria-label="Email"
              leftIcon={<MailIcon />}
              placeholder="name@company.com"
              size={size}
              type="email"
            />
          </Stage>
        ))}
      </Example>

      <Example title="Trailing icon and button" contentClassName="items-start">
        <Stage id="Field-input-trailing-icon">
          <Input
            aria-label="Password"
            defaultValue="correct horse"
            leftIcon={<LockIcon />}
            rightIcon={<ChevronDownIcon />}
            size="md"
            type="password"
          />
        </Stage>
        <Stage id="Field-input-icon-button">
          <Input
            aria-label="Password"
            defaultValue="correct horse"
            leftIcon={<LockIcon />}
            rightIcon={
              <Button aria-label="Show password" size="icon-sm" variant="ghost">
                <EyeIcon />
              </Button>
            }
            size="md"
            type="password"
          />
        </Stage>
      </Example>

      <Example title="Prefix and suffix" contentClassName="items-start">
        <Stage id="Field-input-prefix">
          <Input aria-label="Website" placeholder="example.com" prefixText="https://" size="md" />
        </Stage>
        <Stage id="Field-input-suffix">
          <Input
            aria-label="Subdomain"
            defaultValue="northside"
            size="md"
            suffixText=".saastemp.com"
          />
        </Stage>
      </Example>

      <Example
        title="Read-only and disabled"
        description="Read-only drops the shadow and uses the subtle edge; disabled is bg-muted with no edge."
        contentClassName="items-start"
      >
        <Stage id="Field-input-readonly">
          <Input
            aria-label="Email"
            defaultValue="aarav@northside.example"
            leftIcon={<MailIcon />}
            readOnly
            size="md"
          />
        </Stage>
        <Stage id="Field-input-disabled">
          <Input
            aria-label="Email"
            disabled
            leftIcon={<MailIcon />}
            placeholder="name@company.com"
            size="md"
          />
        </Stage>
        <Stage id="Field-input-disabled-filled">
          <Input
            aria-label="Website"
            defaultValue="northside.example"
            disabled
            prefixText="https://"
            size="md"
          />
        </Stage>
      </Example>

      <Example
        title="Invalid"
        description="Invalid, then read-only or disabled: those win over the danger edge."
        contentClassName="items-start"
      >
        <Stage id="Field-input-invalid">
          <Input aria-label="Email" aria-invalid defaultValue="aarav@" size="md" type="email" />
        </Stage>
        <Stage id="Field-input-invalid-icon-lg">
          <Input
            aria-label="Email"
            aria-invalid
            defaultValue="aarav@"
            leftIcon={<MailIcon />}
            size="lg"
            type="email"
          />
        </Stage>
        <Stage id="Field-input-invalid-disabled">
          <Input
            aria-label="Email"
            aria-invalid
            defaultValue="aarav@"
            disabled
            size="md"
            type="email"
          />
        </Stage>
        <Stage id="Field-input-invalid-readonly">
          <Input
            aria-label="Email"
            aria-invalid
            defaultValue="aarav@"
            readOnly
            size="md"
            type="email"
          />
        </Stage>
      </Example>

      <Example
        title="Field: label, hint, error"
        description="6px from label to control, 8px from control to message. The error message starts with the alert icon; a hint never has one."
        contentClassName="items-start"
      >
        <Stage id="Field-field-hint">
          <Field>
            <Label bold htmlFor="ds-field-hint" required>
              Work email
            </Label>
            <Input
              helperIcon={null}
              helperText="We only use this to sign you in."
              id="ds-field-hint"
              leftIcon={<MailIcon />}
              placeholder="name@company.com"
              size="md"
              type="email"
            />
          </Field>
        </Stage>
        <Stage id="Field-field-error">
          <Field>
            <Label bold htmlFor="ds-field-error">
              Work email
            </Label>
            <Input
              defaultValue="aarav@"
              error
              helperText="Enter a valid email address."
              id="ds-field-error"
              size="md"
              type="email"
            />
          </Field>
        </Stage>
        <Stage id="Field-field-optional">
          <Field>
            <Label bold htmlFor="ds-field-optional" optional>
              Phone number
            </Label>
            <Input
              helperIcon={null}
              helperText="Used only for appointment reminders."
              id="ds-field-optional"
              placeholder="(555) 000-0000"
              size="md"
              type="tel"
            />
          </Field>
        </Stage>
        <Stage id="Field-field-error-lg">
          <Field>
            <Label bold htmlFor="ds-field-error-lg" required>
              Full name
            </Label>
            <Input
              error
              helperText="Enter the patient's full name."
              id="ds-field-error-lg"
              size="lg"
              type="text"
            />
          </Field>
        </Stage>
      </Example>
    </ComponentSection>
  );
}
