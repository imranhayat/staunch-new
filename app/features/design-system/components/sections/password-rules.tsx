import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { PasswordRules } from '@/shared/ui/password-rules';

export function PasswordRulesSection() {
  return (
    <ComponentSection
      description="The checklist under a new-password field. It stays collapsed until the field is focused or has a value. An unmet rule is a gray minus; a met rule is a green check. The words are the app password policy (8 or more characters, upper, lower, and a special character)."
      id="password-rules"
      title="Password rules"
    >
      <Example
        description="Nothing typed and the field is not focused: the list is collapsed."
        title="Empty"
      >
        <DsCase id="PasswordRules-empty">
          <PasswordRules password="" />
        </DsCase>
      </Example>
      <Example
        description="Focused, or opened for the gallery, before anything passes: every rule is a gray minus."
        title="Open, nothing met"
      >
        <DsCase id="PasswordRules-open">
          <PasswordRules open password="" />
        </DsCase>
      </Example>
      <Example
        description="Met rules turn green with a check. The others stay a gray minus."
        title="Partly met"
      >
        <DsCase id="PasswordRules-partial">
          <PasswordRules password="abc" />
        </DsCase>
      </Example>
      <Example description="Every rule met." title="All met">
        <DsCase id="PasswordRules-met">
          <PasswordRules password="Abcdef1!" />
        </DsCase>
      </Example>
      <Example
        description="announce adds aria-live polite and a spoken met or not met note per rule, for screens that want changes read out. Off by default."
        title="Announced"
      >
        <DsCase id="PasswordRules-announce">
          <PasswordRules announce password="Abcdefgh" />
        </DsCase>
      </Example>
    </ComponentSection>
  );
}
