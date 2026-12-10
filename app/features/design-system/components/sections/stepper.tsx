import { DsCase } from '@/features/design-system/components/DsCase';
import {
  ComponentSection,
  Example,
  ExampleGrid,
} from '@/features/design-system/components/Showcase';
import { Stepper, StepperBadge, StepperItem } from '@/shared/ui/stepper';

const STEPS = [
  {
    description: 'Add basic info',
    label: 'Basic Details',
    state: 'success' as const,
  },
  {
    description: 'Invite your team',
    label: 'Team',
    state: 'current' as const,
  },
  {
    description: 'Before finishing',
    label: 'Review',
    state: 'default' as const,
  },
];

export function StepperSection() {
  return (
    <ComponentSection
      description="Steppers convey progress through numbered steps. It provides a wizard-like workflow."
      id="stepper"
      title="Stepper"
    >
      <Example description="Default, hover, current, success, and error." title="Badge states">
        <div className="flex flex-col gap-5">
          <StepperBadge step={1} />
          <StepperBadge interaction="hover" step={1} />
          <StepperBadge state="current" step={1} />
          <StepperBadge state="success" />
          <StepperBadge state="error" />
        </div>
      </Example>

      <ExampleGrid>
        <Example
          description="Label sits to the right of the badge."
          title="Item direction horizontal"
        >
          <StepperItem label="Label" />
        </Example>
        <Example description="Label sits below the badge." title="Item direction vertical">
          <StepperItem direction="vertical" label="Label" />
        </Example>
      </ExampleGrid>

      <Example
        contentClassName="block w-full"
        description="Labels below the badges. Connectors stretch between steps."
        title="Horizontal"
      >
        <Stepper itemDirection="vertical">
          {STEPS.map((step) => (
            <StepperItem key={step.label} label={step.label} state={step.state} />
          ))}
        </Stepper>
      </Example>

      <Example
        contentClassName="block w-full"
        description="Labels beside the badges, with supporting descriptions."
        title="Horizontal with descriptions"
      >
        <DsCase id="Stepper-horizontal">
          <div className="w-[720px]">
            <Stepper aria-label="Setup progress">
              {STEPS.map((step) => (
                <StepperItem
                  key={step.label}
                  description={step.description}
                  label={step.label}
                  state={step.state}
                />
              ))}
            </Stepper>
          </div>
        </DsCase>
      </Example>

      <Example
        contentClassName="block w-full"
        description="Labels beside the badges in a column."
        title="Vertical"
      >
        <DsCase id="Stepper-vertical">
          <div className="w-[320px]">
            <Stepper aria-label="Setup progress" direction="vertical">
              {STEPS.map((step) => (
                <StepperItem
                  key={step.label}
                  description={step.description}
                  label={step.label}
                  state={step.state}
                />
              ))}
            </Stepper>
          </div>
        </DsCase>
      </Example>

      <Example
        contentClassName="block w-full"
        description="Labels below the badges in a column."
        title="Vertical with labels below"
      >
        <Stepper direction="vertical" itemDirection="vertical">
          {STEPS.map((step) => (
            <StepperItem key={step.label} label={step.label} state={step.state} />
          ))}
        </Stepper>
      </Example>

      <Example
        contentClassName="block w-full"
        description="variant wizard, the design file's import steps: no connectors, 24px gaps, accent current marker, hairline underneath."
        title="Wizard"
      >
        <DsCase id="Stepper-wizard">
          <div className="w-[720px]">
            <Stepper aria-label="Import steps" variant="wizard">
              <StepperItem label="Upload file" state="success" />
              <StepperItem label="Map columns" state="current" />
              <StepperItem label="Review" />
            </Stepper>
          </div>
        </DsCase>
      </Example>

      <Example
        contentClassName="block w-full"
        description="variant dots, the compact request-card progress: joined dots (done, current with ring, upcoming), the current step's name and Step n of N."
        title="Dots"
      >
        <div className="flex w-[640px] flex-col gap-3">
          <DsCase id="Stepper-dots-progress">
            <div className="w-[560px]">
              <Stepper aria-label="Referral progress" variant="dots">
                <StepperItem label="Submitted" state="success" />
                <StepperItem description="Waiting on Dr. Cole" label="Approval" state="current" />
                <StepperItem label="Scheduled" />
                <StepperItem label="Completed" />
              </Stepper>
            </div>
          </DsCase>
          <DsCase id="Stepper-dots-error">
            <div className="w-[560px]">
              <Stepper variant="dots">
                <StepperItem label="Submitted" state="success" />
                <StepperItem label="Approval" state="success" />
                <StepperItem label="Insurance check" state="error" />
                <StepperItem label="Scheduled" />
                <StepperItem label="Completed" />
              </Stepper>
            </div>
          </DsCase>
          <DsCase id="Stepper-dots-start">
            <div className="w-[560px]">
              <Stepper variant="dots">
                <StepperItem label="Submitted" state="current" />
                <StepperItem label="Approval" />
                <StepperItem label="Scheduled" />
              </Stepper>
            </div>
          </DsCase>
          <DsCase id="Stepper-dots-complete">
            <div className="w-[560px]">
              <Stepper getStepCountLabel={(n, total) => `${n} / ${total} done`} variant="dots">
                <StepperItem label="Submitted" state="success" />
                <StepperItem label="Approval" state="success" />
                <StepperItem label="Completed" state="success" />
              </Stepper>
            </div>
          </DsCase>
        </div>
      </Example>

      <Example
        contentClassName="block w-full"
        description="Error on the current step, remaining steps upcoming."
        title="Error state"
      >
        <Stepper>
          <StepperItem label="Account" state="success" />
          <StepperItem description="Invite failed" label="Team" state="error" />
          <StepperItem label="Confirm" />
        </Stepper>
      </Example>
    </ComponentSection>
  );
}
