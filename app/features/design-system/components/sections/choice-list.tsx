import { useState } from 'react';

import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { ChoiceCard } from '@/shared/ui/choice-card';
import { ChoiceList, ChoiceTile } from '@/shared/ui/choice-list';
import {
  BriefcaseIcon,
  CalendarIcon,
  ClipboardListIcon,
  MailIcon,
  RepeatIcon,
  StethoscopeIcon,
  UserIcon,
  UsersIcon,
} from '@/shared/ui/icons';

const VISIT_TYPES = [
  { icon: <UserIcon />, label: 'Initial' },
  { icon: <CalendarIcon />, label: 'Follow-up' },
  { icon: <RepeatIcon />, label: 'Recurring' },
  { icon: <StethoscopeIcon />, label: 'Examination' },
  { icon: <ClipboardListIcon />, label: 'Procedure' },
];

function VisitTypeGrid({
  columns,
  disabled,
  initial = 0,
  items = VISIT_TYPES,
}: {
  columns?: 2 | 3 | 4 | 5;
  disabled?: boolean;
  initial?: number | null;
  items?: typeof VISIT_TYPES;
}) {
  const [selected, setSelected] = useState(initial);

  return (
    <ChoiceList aria-label="Visit type" columns={columns} layout="grid" role="group">
      {items.map((item, index) => (
        <ChoiceTile
          disabled={disabled}
          icon={item.icon}
          key={item.label}
          onPressedChange={(pressed) => setSelected(pressed ? index : null)}
          pressed={selected === index}
        >
          {item.label}
        </ChoiceTile>
      ))}
    </ChoiceList>
  );
}

export function ChoiceListSection() {
  return (
    <ComponentSection
      description="A vertical stack of choice cards with an 8px gap. Give it role radiogroup (radio cards) or group (checkbox cards) and an accessible name; it adds no state of its own."
      id="choice-list"
      title="Choice List"
    >
      <Example
        title="Radio group"
        description="role radiogroup with one preselected option."
        contentClassName="items-start"
      >
        <DsCase id="ChoiceList-radio">
          <ChoiceList aria-label="Provider tier" className="w-90" role="radiogroup">
            <ChoiceCard
              helperIcon={null}
              helperText="Preferred provider, listed first when you assign"
              icon={<UsersIcon />}
              name="ds-list-tier"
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
              name="ds-list-tier"
              type="radio"
              value="B"
            >
              B-tier
            </ChoiceCard>
          </ChoiceList>
        </DsCase>
      </Example>

      <Example
        title="Checkbox group"
        description="role group, several options can be on."
        contentClassName="items-start"
      >
        <DsCase id="ChoiceList-checkbox">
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
            <ChoiceCard
              defaultChecked
              helperIcon={null}
              helperText="Notify when a case is overdue"
              icon={<BriefcaseIcon />}
              type="checkbox"
            >
              Overdue
            </ChoiceCard>
          </ChoiceList>
        </DsCase>
      </Example>

      <Example
        title="Medium rows"
        description="The size option on each card tightens the vertical padding; the list gap stays 8px."
        contentClassName="items-start"
      >
        <DsCase id="ChoiceList-medium">
          <ChoiceList aria-label="Visit type" className="w-90" role="radiogroup">
            <ChoiceCard name="ds-list-visit" size="medium" type="radio" value="in-person">
              In person
            </ChoiceCard>
            <ChoiceCard
              defaultChecked
              name="ds-list-visit"
              size="medium"
              type="radio"
              value="video"
            >
              Video
            </ChoiceCard>
            <ChoiceCard name="ds-list-visit" size="medium" type="radio" value="phone">
              Phone
            </ChoiceCard>
          </ChoiceList>
        </DsCase>
      </Example>

      <Example
        title="Tile grid"
        description="layout grid: icon-over-label tiles that toggle (aria-pressed), five across by default. The icon and a 1px ring turn accent when pressed."
        contentClassName="items-start"
      >
        <DsCase id="ChoiceList-grid">
          <div className="w-170">
            <VisitTypeGrid />
          </div>
        </DsCase>
        <DsCase id="ChoiceList-grid-none">
          <div className="w-170">
            <VisitTypeGrid initial={null} />
          </div>
        </DsCase>
        <DsCase id="ChoiceList-grid-3">
          <div className="w-110">
            <VisitTypeGrid columns={3} initial={1} items={VISIT_TYPES.slice(0, 3)} />
          </div>
        </DsCase>
        <DsCase id="ChoiceList-grid-disabled">
          <div className="w-170">
            <VisitTypeGrid disabled />
          </div>
        </DsCase>
        <DsCase id="ChoiceList-grid-narrow">
          <div className="w-80">
            <VisitTypeGrid initial={2} />
          </div>
        </DsCase>
      </Example>

      <Example title="Disabled" contentClassName="items-start">
        <DsCase id="ChoiceList-disabled">
          <ChoiceList aria-label="Provider tier" className="w-90" role="radiogroup">
            <ChoiceCard
              disabled
              helperIcon={null}
              helperText="Preferred provider, listed first when you assign"
              icon={<UsersIcon />}
              name="ds-list-tier-dis"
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
              name="ds-list-tier-dis"
              type="radio"
              value="B"
            >
              B-tier
            </ChoiceCard>
          </ChoiceList>
        </DsCase>
      </Example>
    </ComponentSection>
  );
}
