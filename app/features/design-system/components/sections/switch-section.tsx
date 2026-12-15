import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { Switch } from '@/shared/ui/switch';

const LABEL = 'Two-factor sign in';

export function SwitchSection() {
  return (
    <ComponentSection
      id="switch"
      title="Switch"
      description="For settings that apply immediately. 40 by 24 track, 20px thumb. The off track edge is border-strong; on is solid bg-fg-primary."
    >
      <Example title="States" contentClassName="items-start gap-8">
        <DsCase id="Switch-off">
          <Switch>{LABEL}</Switch>
        </DsCase>
        <DsCase id="Switch-on">
          <Switch defaultChecked>{LABEL}</Switch>
        </DsCase>
      </Example>

      <Example title="Disabled" contentClassName="items-start gap-8">
        <DsCase id="Switch-disabled-off">
          <Switch disabled>{LABEL}</Switch>
        </DsCase>
        <DsCase id="Switch-disabled-on">
          <Switch defaultChecked disabled>
            {LABEL}
          </Switch>
        </DsCase>
      </Example>

      <Example
        title="Label for screen readers only"
        description="When the text sits elsewhere (a settings row)."
        contentClassName="items-start gap-8"
      >
        <DsCase id="Switch-sr-label">
          <Switch defaultChecked hideLabel>
            {LABEL}
          </Switch>
        </DsCase>
      </Example>
    </ComponentSection>
  );
}
