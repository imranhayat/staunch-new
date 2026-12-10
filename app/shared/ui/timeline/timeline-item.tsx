import { CheckIcon, CircleAlertIcon, CircleCheckIcon } from '@/shared/ui/icons';

import {
  actionsClass,
  bodyClass,
  metaClass,
  nestedClass,
  rowsMetaClass,
  stepsBodyClass,
  titleClass,
} from './constants';
import { useTimelineVariant } from './timeline-context';
import type { TimelineItemProps } from './types';
import {
  DEFAULT_STATE_LABELS,
  getTimelineItemClassName,
  getTimelineMarkerClassName,
} from './utils';

function DefaultMarker({ rows, state }: { rows: boolean; state: TimelineItemProps['state'] }) {
  if (state === 'done') return rows ? <CircleCheckIcon /> : <CheckIcon />;
  if (state === 'current' && rows) return <CircleAlertIcon />;
  return null;
}

export function TimelineItem({
  actions,
  children,
  className,
  marker,
  meta,
  state = 'upcoming',
  stateLabel,
  title,
  tone = 'neutral',
  ...props
}: TimelineItemProps) {
  const variant = useTimelineVariant();
  const rows = variant === 'rows';

  return (
    <li
      aria-current={state === 'current' ? 'step' : undefined}
      className={getTimelineItemClassName({ className, tone, variant })}
      data-slot="timeline-item"
      data-state={state}
      data-tone={tone === 'neutral' ? undefined : tone}
      {...props}
    >
      <span
        aria-hidden
        className={getTimelineMarkerClassName({ hasMarker: marker != null, state, tone, variant })}
        data-slot="timeline-marker"
      >
        {marker ?? <DefaultMarker rows={rows} state={state} />}
      </span>
      <div className={rows ? bodyClass : stepsBodyClass} data-slot="timeline-body">
        <b
          className={titleClass[variant]}
          data-slot="timeline-title"
          data-state={state}
          data-tone={tone === 'neutral' ? undefined : tone}
        >
          <span className="sr-only">{stateLabel ?? DEFAULT_STATE_LABELS[state]}: </span>
          {title}
        </b>
        {meta ? (
          <span className={rows ? rowsMetaClass : metaClass} data-slot="timeline-meta">
            {meta}
          </span>
        ) : null}
        {children ? <div className={nestedClass}>{children}</div> : null}
      </div>
      {actions ? (
        <div className={actionsClass} data-slot="timeline-actions">
          {actions}
        </div>
      ) : null}
    </li>
  );
}
