import { DsCase } from '@/features/design-system/components/DsCase';
import {
  ComponentSection,
  Example,
  ExampleGrid,
} from '@/features/design-system/components/Showcase';
import { Progress, type ProgressSize, type ProgressTone } from '@/shared/ui/progress';
import { Typography } from '@/shared/ui/Typography';

const DS_CASES: Array<{
  id: string;
  indeterminate?: boolean;
  label: string;
  size?: ProgressSize;
  tone?: ProgressTone;
  value: number;
}> = [
  { id: 'Loading-progress', label: 'Upload', value: 40 },
  { id: 'Loading-progress-empty', label: 'Upload', value: 0 },
  { id: 'Loading-progress-sm', label: 'Upload', size: 'sm', value: 40 },
  { id: 'Loading-progress-success', label: 'Upload', tone: 'success', value: 100 },
  { id: 'Loading-progress-success-partial', label: 'Upload', tone: 'success', value: 72 },
  { id: 'Loading-progress-danger', label: 'Storage', tone: 'danger', value: 95 },
  { id: 'Loading-progress-sm-success', label: 'Upload', size: 'sm', tone: 'success', value: 72 },
  { id: 'Loading-progress-indeterminate', indeterminate: true, label: 'Loading', value: 0 },
];

const MATRIX_TONES: ProgressTone[] = ['default', 'success', 'danger'];
const MATRIX_SIZES: ProgressSize[] = ['md', 'sm'];
const MATRIX_VALUES = [0, 40, 75, 100];

export function ProgressSection() {
  return (
    <ComponentSection
      description="Displays an indicator showing the completion progress of a task, typically displayed as a progress bar."
      id="progress"
      title="Progress"
    >
      <Example
        contentClassName="flex-col items-start"
        description="Track 8 high (sm 4), radius 6 (rounded-sm), bg-muted; bar bg-fg-primary. tone success for a finished or healthy bar, danger for over-limit; indeterminate loops a bar."
        title="Bar"
      >
        {DS_CASES.map(({ id, label, ...rest }) => (
          <DsCase id={id} key={id}>
            <div className="w-60">
              <Progress aria-label={label} {...rest} />
            </div>
          </DsCase>
        ))}
      </Example>

      <Example
        contentClassName="flex-col items-start"
        description="tone importing: accent fill with a lighter lead-in, the design file's import run. Optional; success stays green at 100."
        title="Importing"
      >
        <DsCase id="Progress-importing">
          <div className="w-60">
            <Progress aria-label="Importing" tone="importing" value={64} />
          </div>
        </DsCase>
      </Example>

      {MATRIX_SIZES.map((size) => (
        <Example
          contentClassName="flex-col items-start gap-5"
          description={`Every tone at 0, 40, 75 and 100 percent. Track ${size === 'sm' ? 4 : 8} high.`}
          key={size}
          title={`Size ${size}, tone by value`}
        >
          {MATRIX_TONES.map((tone) => (
            <div className="flex flex-wrap items-end gap-x-6 gap-y-3" key={tone}>
              {MATRIX_VALUES.map((value) => (
                <DsCase id={`Progress-${size}-${tone}-${value}`} key={value}>
                  <div className="flex w-44 flex-col gap-1">
                    <span className="text-body-sm text-fg-secondary">
                      {tone} {value}%
                    </span>
                    <Progress aria-label="Upload" size={size} tone={tone} value={value} />
                  </div>
                </DsCase>
              ))}
            </div>
          ))}
          <DsCase id={`Progress-${size}-indeterminate`}>
            <div className="flex w-44 flex-col gap-1">
              <span className="text-body-sm text-fg-secondary">indeterminate (loops)</span>
              <Progress aria-label="Loading" indeterminate size={size} />
            </div>
          </DsCase>
        </Example>
      ))}

      <Example
        contentClassName="w-full flex-col items-stretch gap-5"
        description="Label left, label above, value to the right, value below, and both."
        title="Label placement"
      >
        <DsCase id="Progress-label-left">
          <div className="w-96">
            <Progress label="Upload" value={60} />
          </div>
        </DsCase>
        <DsCase id="Progress-label-right">
          <div className="w-96">
            <Progress value={60} valueLabel="60%" />
          </div>
        </DsCase>
        <DsCase id="Progress-label-both">
          <div className="w-96">
            <Progress label="Upload" value={60} valueLabel="60%" />
          </div>
        </DsCase>
        <DsCase id="Progress-label-top">
          <div className="w-96">
            <Progress direction="vertical" label="Upload" value={60} valueLabel="60%" />
          </div>
        </DsCase>
        <DsCase id="Progress-label-top-description">
          <div className="w-96">
            <Progress
              direction="vertical"
              label="Storage"
              labelDescription="9.5 of 10 GB"
              tone="danger"
              value={95}
            />
          </div>
        </DsCase>
        <DsCase id="Progress-label-success">
          <div className="w-96">
            <Progress label="Upload" tone="success" value={100} valueLabel="Done" />
          </div>
        </DsCase>
      </Example>

      <Example
        description="24px ring: every tone at 0, 25, 60 and 100 percent."
        title="Circular, tone by value"
      >
        <div className="flex flex-col gap-4">
          {MATRIX_TONES.map((tone) => (
            <div className="flex flex-wrap items-center gap-6" key={tone}>
              {[0, 25, 60, 100].map((value) => (
                <DsCase id={`Progress-circular-${tone}-${value}`} key={value}>
                  <div className="flex items-center gap-2">
                    <Progress aria-label="Upload" tone={tone} type="circular" value={value} />
                    <span className="text-body-sm text-fg-secondary">
                      {tone} {value}%
                    </span>
                  </div>
                </DsCase>
              ))}
            </div>
          ))}
        </div>
      </Example>

      <ExampleGrid>
        <Example
          contentClassName="w-full flex-col items-stretch"
          description="Thin 4px track. Fill uses brand-primary."
          title="Linear"
        >
          <Progress aria-label="Upload" value={25} />
          <Progress aria-label="Upload" value={60} />
          <Progress aria-label="Upload" value={100} />
        </Example>
        <Example
          contentClassName="w-full flex-col items-stretch"
          description="24px ring. Arc length follows value."
          title="Circular"
        >
          <Progress aria-label="Upload" type="circular" value={25} />
          <Progress aria-label="Upload" type="circular" value={60} />
          <Progress aria-label="Upload" type="circular" value={100} />
        </Example>
      </ExampleGrid>

      <Example
        contentClassName="w-full flex-col items-stretch"
        description="Horizontal keeps label, bar, and status on one row. Vertical stacks them."
        title="Linear direction"
      >
        <div className="space-y-2">
          <Typography
            as="span"
            className="font-mono text-body-sm text-fg-primary"
            variant="caption"
          >
            Direction=Horizontal
          </Typography>
          <Progress label="Label" value={90} valueLabel="Uploading" />
        </div>
        <div className="space-y-2">
          <Typography
            as="span"
            className="font-mono text-body-sm text-fg-primary"
            variant="caption"
          >
            Direction=Vertical
          </Typography>
          <Progress direction="vertical" label="Label" value={90} valueLabel="Uploading" />
        </div>
      </Example>

      <Example
        contentClassName="w-full flex-col items-stretch"
        description="Stacked and inline layouts from the design-system examples."
        title="Linear examples"
      >
        <Progress direction="vertical" label="Processing" labelDescription="75%" value={75} />
        <Progress
          direction="vertical"
          label="Copying..."
          value={80}
          valueLabel="Item 245 of 780"
          valueLabelDescription="80%"
          valueLabelMuted
        />
        <Progress label="Uploading" value={75} valueLabel="75%" />
      </Example>

      <Example
        contentClassName="w-full flex-col items-stretch"
        description="Circle with stacked copy, inline percent, or a trailing value."
        title="Circular examples"
      >
        <Progress
          type="circular"
          value={25}
          valueLabel="Uploading (25%)"
          valueLabelDescription="Please wait while we process your files..."
        />
        <Progress label="Processing" type="circular" value={25} valueLabel="25%" />
        <Progress
          type="circular"
          value={75}
          valueLabel="Uploading"
          valueLabelDescription="75%"
          valueLabelDirection="horizontal"
        />
      </Example>
    </ComponentSection>
  );
}
