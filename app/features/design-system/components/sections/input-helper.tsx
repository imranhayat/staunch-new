import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { CheckIcon } from '@/shared/ui/icons';
import { InputHelper } from '@/shared/ui/input-helper';

export function InputHelperSection() {
  return (
    <ComponentSection
      description="The message under a control: body-sm text with a 16px icon, 4px gap and a 4px top margin. A hint is secondary text with the info icon; an error is danger text with the alert icon. Input, Textarea, Checkbox, Radio, Switch, OTP and Phone input use it."
      id="input-helper"
      title="Input Helper"
    >
      <Example title="Hint" contentClassName="items-start">
        <DsCase id="InputHelper-hint">
          <InputHelper id="ds-ih-hint">We only use this to sign you in.</InputHelper>
        </DsCase>
        <DsCase id="InputHelper-hint-no-icon">
          <InputHelper icon={null} id="ds-ih-hint-none">
            We only use this to sign you in.
          </InputHelper>
        </DsCase>
      </Example>

      <Example
        title="Error"
        description="The alert icon is the default for an invalid helper; the colour is never the only signal."
        contentClassName="items-start"
      >
        <DsCase id="InputHelper-error">
          <InputHelper id="ds-ih-error" invalid>
            Enter a valid email address.
          </InputHelper>
        </DsCase>
        <DsCase id="InputHelper-error-no-icon">
          <InputHelper icon={null} id="ds-ih-error-none" invalid>
            Enter a valid email address.
          </InputHelper>
        </DsCase>
      </Example>

      <Example
        title="Custom icon and wrapping"
        description="icon replaces the default; long text wraps and the icon stays on the first line."
        contentClassName="items-start"
      >
        <DsCase id="InputHelper-custom-icon">
          <InputHelper icon={<CheckIcon />} id="ds-ih-custom">
            Email verified.
          </InputHelper>
        </DsCase>
        <DsCase id="InputHelper-wrap">
          <div className="w-60">
            <InputHelper id="ds-ih-wrap">
              Use the address your care team has on file, otherwise we cannot match your account.
            </InputHelper>
          </div>
        </DsCase>
      </Example>
    </ComponentSection>
  );
}
