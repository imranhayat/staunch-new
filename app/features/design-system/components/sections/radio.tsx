import type { ReactNode } from 'react';

import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { Radio, RadioGroup, type RadioProps } from '@/shared/ui/radio';

function Single({ children, selected = false }: { children: ReactNode; selected?: boolean }) {
  return (
    <RadioGroup aria-label="Plan" defaultValue={selected ? 'starter' : undefined}>
      {children}
    </RadioGroup>
  );
}

const STATES: { name: string; props: Partial<RadioProps> }[] = [
  { name: 'Default', props: {} },
  { name: 'Hover', props: { previewState: 'hover' } },
  { name: 'Pressed', props: { previewState: 'pressed' } },
  { name: 'Focus', props: { previewState: 'focus' } },
  { name: 'Disabled', props: { disabled: true } },
];

const PLANS = [
  { description: 'For individuals, free forever.', label: 'Starter', value: 'starter' },
  { description: 'Shared workspaces and roles.', label: 'Team', value: 'team' },
  { description: 'Contact sales.', disabled: true, label: 'Enterprise', value: 'enterprise' },
];

export function RadioSection() {
  return (
    <ComponentSection
      id="radio"
      title="Radio"
      description="20px circle. Checked is solid bg-fg-primary with a white dot; an unchecked radio rests on border-subtle and firms to border-strong on hover, pressed adds the pressed overlay. Groups stack with 12px gaps, or 24px in a row. The DS has a single size."
    >
      {[
        { name: 'Unselected', selected: false },
        { name: 'Selected', selected: true },
      ].map((row) => (
        <Example key={row.name} title={row.name} contentClassName="items-start gap-8">
          {STATES.map((state) => (
            <DsCase
              id={`CheckboxRadio-radio-${row.name.toLowerCase()}-${state.name.toLowerCase()}`}
              key={state.name}
            >
              <div className="flex flex-col gap-2">
                <span className="text-body-sm text-fg-secondary">{state.name}</span>
                <Single selected={row.selected}>
                  <Radio value="starter" {...state.props}>
                    Label
                  </Radio>
                </Single>
              </div>
            </DsCase>
          ))}
        </Example>
      ))}

      <Example title="Invalid and with description" contentClassName="items-start gap-8">
        <DsCase id="CheckboxRadio-radio-invalid">
          <Single>
            <Radio error value="starter">
              Starter
            </Radio>
          </Single>
        </DsCase>
        <DsCase id="CheckboxRadio-radio-desc">
          <Single selected>
            <Radio description="Up to 20 seats." value="starter">
              Team
            </Radio>
          </Single>
        </DsCase>
        <DsCase id="CheckboxRadio-radio-disabled-desc">
          <Single>
            <Radio description="Managed by your admin." disabled value="starter">
              Enterprise
            </Radio>
          </Single>
        </DsCase>
      </Example>

      <Example title="Groups" contentClassName="items-start gap-16">
        <DsCase id="CheckboxRadio-group-vertical">
          <RadioGroup aria-label="Plan" defaultValue="starter" name="ds-group-v">
            {PLANS.map((plan) => (
              <Radio
                description={plan.description}
                disabled={plan.disabled}
                key={plan.value}
                value={plan.value}
              >
                {plan.label}
              </Radio>
            ))}
          </RadioGroup>
        </DsCase>
        <DsCase id="CheckboxRadio-group-horizontal">
          <RadioGroup
            aria-label="View"
            defaultValue="list"
            name="ds-group-h"
            orientation="horizontal"
          >
            <Radio value="list">List</Radio>
            <Radio value="board">Board</Radio>
            <Radio value="calendar">Calendar</Radio>
          </RadioGroup>
        </DsCase>
      </Example>
    </ComponentSection>
  );
}
