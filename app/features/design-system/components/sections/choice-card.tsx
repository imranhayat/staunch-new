import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { ChoiceCard, ChoiceList } from '@/shared/ui/choice-card';
import { BriefcaseIcon, MailIcon, UserIcon, UsersIcon } from '@/shared/ui/icons';

const A_TIER = 'Preferred provider, listed first when you assign';

export function ChoiceCardSection() {
  return (
    <ComponentSection
      id="choice-card"
      title="Choice Card"
      description="Radio or checkbox rows inside a choice list, for when each option needs a short explanation. Selected: bg-primary-subtle fill, a solid purple border and a purple icon. Preselect the default option."
    >
      <Example title="Radio" contentClassName="items-start">
        <DsCase id="CheckboxRadio-choice-list">
          <ChoiceList aria-label="Provider tier" className="w-90" role="radiogroup">
            <ChoiceCard
              helperIcon={null}
              helperText={A_TIER}
              icon={<UsersIcon />}
              name="ds-tier"
              type="radio"
              value="A"
            >
              A-tier
            </ChoiceCard>
            <ChoiceCard
              defaultChecked
              helperIcon={null}
              helperText="Standard provider"
              icon={<BriefcaseIcon />}
              name="ds-tier"
              type="radio"
              value="B"
            >
              B-tier
            </ChoiceCard>
          </ChoiceList>
        </DsCase>
      </Example>

      <Example title="Checkbox" contentClassName="items-start">
        <DsCase id="CheckboxRadio-choice-list-checkbox">
          <ChoiceList aria-label="Notifications" className="w-90" role="group">
            <ChoiceCard
              defaultChecked
              helperIcon={null}
              helperText="Weekly summary of new cases"
              icon={<MailIcon />}
              type="checkbox"
            >
              Email
            </ChoiceCard>
            <ChoiceCard
              helperIcon={null}
              helperText="Notify when a case is assigned to you"
              icon={<UserIcon />}
              type="checkbox"
            >
              Assignee
            </ChoiceCard>
          </ChoiceList>
        </DsCase>
      </Example>

      <Example title="Disabled" contentClassName="items-start">
        <DsCase id="CheckboxRadio-choice-list-disabled">
          <ChoiceList aria-label="Provider tier" className="w-90" role="radiogroup">
            <ChoiceCard
              disabled
              helperIcon={null}
              helperText={A_TIER}
              icon={<UsersIcon />}
              name="ds-tier-dis"
              type="radio"
              value="A"
            >
              A-tier
            </ChoiceCard>
            <ChoiceCard
              defaultChecked
              disabled
              helperIcon={null}
              helperText="Standard provider"
              icon={<BriefcaseIcon />}
              name="ds-tier-dis"
              type="radio"
              value="B"
            >
              B-tier
            </ChoiceCard>
          </ChoiceList>
        </DsCase>
      </Example>

      <Example
        title="Switch row"
        description="A switch in the same card edge, kept for existing callers."
        contentClassName="items-start"
      >
        <div className="w-90">
          <ChoiceCard helperIcon={null} helperText="Send a text before each visit" type="switch">
            Reminders
          </ChoiceCard>
        </div>
      </Example>
    </ComponentSection>
  );
}
