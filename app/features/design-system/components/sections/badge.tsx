import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { Badge, type BadgeTone } from '@/shared/ui/badge';
import {
  CircleAlertIcon,
  CircleCheckIcon,
  ClockIcon,
  InfoIcon,
  MinusIcon,
  TriangleAlertIcon,
} from '@/shared/ui/icons';
import { Tag } from '@/shared/ui/tag';

const TONES: Array<{ id: string; label: string; tone: BadgeTone }> = [
  { id: 'neutral', label: 'Draft', tone: 'neutral' },
  { id: 'brand', label: 'New', tone: 'brand' },
  { id: 'success', label: 'Active', tone: 'success' },
  { id: 'warning', label: 'Pending', tone: 'warning' },
  { id: 'danger', label: 'Failed', tone: 'danger' },
  { id: 'info', label: 'Beta', tone: 'info' },
];

const ICONS: Record<string, React.ReactNode> = {
  brand: null,
  danger: <CircleAlertIcon />,
  info: <InfoIcon />,
  neutral: <MinusIcon />,
  success: <CircleCheckIcon />,
  warning: <ClockIcon />,
};

const OUTLINE: Array<{ icon?: React.ReactNode; id: string; label: string; tone: BadgeTone }> = [
  { id: 'neutral', label: 'Draft', tone: 'neutral' },
  { id: 'brand', label: 'New', tone: 'brand' },
  { icon: <CircleCheckIcon />, id: 'success', label: 'Active', tone: 'success' },
  { icon: <ClockIcon />, id: 'warning', label: 'Pending', tone: 'warning' },
  { icon: <CircleAlertIcon />, id: 'danger', label: 'Overdue', tone: 'danger' },
  { icon: <InfoIcon />, id: 'info', label: 'Scheduled', tone: 'info' },
];

export function BadgeSection() {
  return (
    <ComponentSection
      id="badge"
      title="Badge"
      description="Read-only status label, a full pill. A status always carries a 12px icon and a word, never a dot or colour alone. A count or plain tag stays text only. Sizes 20 and md 24."
    >
      {(
        [
          { id: 'sm-filled', label: 'SM (20), filled', props: { size: 'sm' } },
          { id: 'md-filled', label: 'MD (24), filled', props: { size: 'md' } },
          {
            id: 'sm-outline',
            label: 'Outlined SM (20)',
            props: { appearance: 'outline', size: 'sm' },
          },
          {
            id: 'md-outline',
            label: 'Outlined MD (24)',
            props: { appearance: 'outline', size: 'md' },
          },
          { id: 'sm-dot', label: 'With dot, SM', props: { leadingDot: true, size: 'sm' } },
          { id: 'md-dot', label: 'With dot, MD', props: { leadingDot: true, size: 'md' } },
          { id: 'sm-icon', label: 'With icon, SM', icon: true, props: { size: 'sm' } },
          { id: 'md-icon', label: 'With icon, MD', icon: true, props: { size: 'md' } },
        ] as const
      ).map((row) => (
        <Example key={row.id} title={row.label}>
          {TONES.map(({ id, label, tone }) => (
            <DsCase id={`Badge-matrix-${row.id}-${id}`} key={id}>
              <div className="flex flex-col items-start gap-1">
                <span className="text-body-sm text-fg-secondary">{id}</span>
                <Badge {...row.props} tone={tone}>
                  {'icon' in row ? ICONS[id] : null}
                  {label}
                </Badge>
              </div>
            </DsCase>
          ))}
        </Example>
      ))}

      <Example title="Standalone dot" description="No label: a 12px dot in the tone's colour.">
        {TONES.map(({ id, tone }) => (
          <DsCase id={`Badge-dot-${id}`} key={id}>
            <Badge dot tone={tone} />
          </DsCase>
        ))}
      </Example>

      <Example
        title="Tones"
        description="Neutral, brand, success, warning (clock or triangle-alert), danger, info."
      >
        <DsCase id="Badge-neutral">
          <Badge>Draft</Badge>
        </DsCase>
        <DsCase id="Badge-brand">
          <Badge tone="brand">New</Badge>
        </DsCase>
        <DsCase id="Badge-success">
          <Badge tone="success">
            <CircleCheckIcon />
            Active
          </Badge>
        </DsCase>
        <DsCase id="Badge-warning">
          <Badge tone="warning">
            <ClockIcon />
            Pending
          </Badge>
        </DsCase>
        <DsCase id="Badge-warning-alert">
          <Badge tone="warning">
            <TriangleAlertIcon />
            Needs attention
          </Badge>
        </DsCase>
        <DsCase id="Badge-danger">
          <Badge tone="danger">
            <CircleAlertIcon />
            Overdue
          </Badge>
        </DsCase>
        <DsCase id="Badge-info">
          <Badge tone="info">
            <InfoIcon />
            Scheduled
          </Badge>
        </DsCase>
        <DsCase id="Badge-neutral-icon">
          <Badge>
            <MinusIcon />
            Inactive
          </Badge>
        </DsCase>
        <DsCase id="Badge-count">
          <Badge tone="warning">2</Badge>
        </DsCase>
      </Example>

      <Example title="Size md">
        <DsCase id="Badge-md-neutral">
          <Badge size="md">Draft</Badge>
        </DsCase>
        <DsCase id="Badge-md-success">
          <Badge size="md" tone="success">
            <CircleCheckIcon />
            Active
          </Badge>
        </DsCase>
        <DsCase id="Badge-md-danger">
          <Badge size="md" tone="danger">
            <CircleAlertIcon />
            Overdue
          </Badge>
        </DsCase>
      </Example>

      <Example
        title="Outlined"
        description="Keeps the tint and adds a 1px edge in the tone's text colour at 40%. Available, but no screen uses it."
      >
        {OUTLINE.map(({ icon, id, label, tone }) => (
          <DsCase id={`Badge-outline-${id}`} key={id}>
            <Badge appearance="outline" tone={tone}>
              {icon}
              {label}
            </Badge>
          </DsCase>
        ))}
        <DsCase id="Badge-outline-md">
          <Badge appearance="outline" size="md" tone="success">
            <CircleCheckIcon />
            Active
          </Badge>
        </DsCase>
      </Example>

      <Example
        title="Status tag"
        description="A soft pill for workflow states such as treatment status. Same tones as the badge, 24 high, no icon. Brand is the purple accent for scheduled states."
      >
        <DsCase id="Badge-tag-status-neutral">
          <Tag className="px-2" showDot={false} size="lg">
            Not started
          </Tag>
        </DsCase>
        <DsCase id="Badge-tag-status-success">
          <Tag className="px-2" showDot={false} size="lg" tone="success">
            In treatment
          </Tag>
        </DsCase>
        <DsCase id="Badge-tag-status-warning">
          <Tag className="px-2" showDot={false} size="lg" tone="warning">
            Awaiting referral
          </Tag>
        </DsCase>
        <DsCase id="Badge-tag-status-danger">
          <Tag className="px-2" showDot={false} size="lg" tone="danger">
            Declined
          </Tag>
        </DsCase>
        <DsCase id="Badge-tag-status-info">
          <Tag className="px-2" showDot={false} size="lg" tone="info">
            Referred
          </Tag>
        </DsCase>
        <DsCase id="Badge-tag-status-brand">
          <Tag className="px-2" showDot={false} size="lg" tone="brand">
            Booked · Nov 24
          </Tag>
        </DsCase>
        <DsCase id="Badge-tag-status-icon">
          <Tag className="px-2" showDot={false} size="lg" tone="success">
            <span className="inline-flex items-center gap-1">
              <CircleCheckIcon className="size-icon-xs shrink-0" />
              In treatment
            </span>
          </Tag>
        </DsCase>
      </Example>
    </ComponentSection>
  );
}
