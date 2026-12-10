import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { CheckIcon, CircleAlertIcon, ClockIcon, UserIcon } from '@/shared/ui/icons';
import { StatIcon } from '@/shared/ui/stat-icon';

export function StatIconSection() {
  return (
    <ComponentSection
      description="A round 48px chip that tints an icon by status. The tint is never the only signal: the icon and the words next to it carry the status."
      id="stat-icon"
      title="Stat icon"
    >
      <Example
        description="Neutral is the default. Success, warning and danger map to status; brand is for plain counts."
        title="Tones"
      >
        <DsCase id="StatIcon-tone-neutral">
          <StatIcon>
            <CheckIcon />
          </StatIcon>
        </DsCase>
        <DsCase id="StatIcon-tone-success">
          <StatIcon tone="success">
            <CheckIcon />
          </StatIcon>
        </DsCase>
        <DsCase id="StatIcon-tone-warning">
          <StatIcon tone="warning">
            <ClockIcon />
          </StatIcon>
        </DsCase>
        <DsCase id="StatIcon-tone-danger">
          <StatIcon tone="danger">
            <CircleAlertIcon />
          </StatIcon>
        </DsCase>
        <DsCase id="StatIcon-tone-brand">
          <StatIcon tone="brand">
            <UserIcon />
          </StatIcon>
        </DsCase>
      </Example>
    </ComponentSection>
  );
}
