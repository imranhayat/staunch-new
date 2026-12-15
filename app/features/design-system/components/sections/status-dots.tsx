import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { STATUS_DOT_SIZES, StatusDots, type StatusDotState } from '@/shared/ui/status-dots';

const HISTORY: StatusDotState[] = [
  'attended',
  'attended',
  'attended',
  'missed',
  'attended',
  'attended',
  'attended',
  'attended',
  'upcoming',
  'upcoming',
];

const LONG_HISTORY: StatusDotState[] = [...HISTORY, ...HISTORY, ...HISTORY];

const SUMMARY = 'Last 10 appointments, oldest to newest. 8 attended, 1 missed, 2 upcoming.';

export function StatusDotsSection() {
  return (
    <ComponentSection
      description="A strip of small dots for recent history, oldest to newest. It is one image with a spoken label; colour never carries the state alone, so show the same words beside it."
      id="status-dots"
      title="Status dots"
    >
      <Example
        description="size lg (16, the default), md (12), sm (10) and xs (8). lg uses an 8 gap, the others 4."
        title="Sizes"
      >
        {STATUS_DOT_SIZES.map((size) => (
          <DsCase id={`StatusDots-${size}-mixed`} key={size}>
            <StatusDots label={SUMMARY} size={size} states={HISTORY} />
          </DsCase>
        ))}
      </Example>

      <Example
        description="attended (green), missed (red), upcoming (violet) and empty (outlined grey)."
        title="States"
      >
        <DsCase id="StatusDots-lg-attended">
          <StatusDots label="2 attended" states={['attended', 'attended']} />
        </DsCase>
        <DsCase id="StatusDots-lg-missed">
          <StatusDots label="2 missed" states={['missed', 'missed']} />
        </DsCase>
        <DsCase id="StatusDots-lg-upcoming">
          <StatusDots label="2 upcoming" states={['upcoming', 'upcoming']} />
        </DsCase>
        <DsCase id="StatusDots-lg-empty">
          <StatusDots label="2 not yet recorded" states={['empty', 'empty']} />
        </DsCase>
      </Example>

      <Example
        description="With its words, as the strip always ships. wrap (default) lets a long strip fold; wrap={false} keeps one line."
        title="With text and wrapping"
      >
        <div className="flex flex-col gap-3">
          <DsCase id="StatusDots-with-text">
            <div className="flex flex-col gap-2">
              <StatusDots label={SUMMARY} states={HISTORY} />
              <span className="text-body-base text-fg-secondary">{SUMMARY}</span>
            </div>
          </DsCase>
          <DsCase id="StatusDots-wrap">
            <div className="w-64">
              <StatusDots label="30 appointments, oldest to newest." states={LONG_HISTORY} />
            </div>
          </DsCase>
          <DsCase id="StatusDots-nowrap">
            <div className="w-64 overflow-hidden">
              <StatusDots
                label="30 appointments, oldest to newest."
                size="sm"
                states={LONG_HISTORY}
                wrap={false}
              />
            </div>
          </DsCase>
        </div>
      </Example>
    </ComponentSection>
  );
}
