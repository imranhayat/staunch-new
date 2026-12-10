import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { ProgressCircle, type ProgressCircleTone } from '@/shared/ui/progress-circle';

const TONES: ProgressCircleTone[] = ['default', 'success', 'danger', 'importing'];
const VALUES = [0, 25, 50, 75, 100];

export function ProgressCircleSection() {
  return (
    <ComponentSection
      description="The 24px ring that Progress draws for type circular. Track bg-muted, arc in the tone colour with round caps, starting at 12 o'clock. It is decorative (aria-hidden): the surrounding Progress carries the progressbar role and the value."
      id="progress-circle"
      title="Progress Circle"
    >
      {TONES.map((tone) => (
        <Example
          description={`tone ${tone}: every value from 0 to 100 percent.`}
          key={tone}
          title={`Tone ${tone}`}
        >
          {VALUES.map((value) => (
            <DsCase id={`ProgressCircle-${tone}-${value}`} key={value}>
              <div className="flex items-center gap-2">
                <ProgressCircle percent={value} tone={tone} />
                <span className="text-body-sm text-fg-secondary">{value}%</span>
              </div>
            </DsCase>
          ))}
        </Example>
      ))}

      <Example
        description="Default tone is default. Beside text, the ring sits on the text's centre line."
        title="With text"
      >
        <DsCase id="ProgressCircle-with-text">
          <div className="flex items-center gap-2">
            <ProgressCircle percent={60} />
            <span className="text-body-base text-fg-default">Uploading 60%</span>
          </div>
        </DsCase>
      </Example>
    </ComponentSection>
  );
}
