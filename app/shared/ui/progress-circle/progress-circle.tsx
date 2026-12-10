import { CIRCLE_SIZE, CIRCLE_STROKE_WIDTH, circleClass, trackClass } from './constants';
import type { ProgressCircleProps } from './types';
import { CIRCLE_CIRCUMFERENCE, CIRCLE_RADIUS, getArcClassName, getArcOffset } from './utils';

/** The 24px ring `Progress` draws for `type="circular"`. Decorative: the parent carries the progressbar role. */
export function ProgressCircle({ percent, tone = 'default' }: ProgressCircleProps) {
  return (
    <svg
      aria-hidden="true"
      className={circleClass}
      data-slot="progress-circle"
      data-tone={tone}
      fill="none"
      viewBox={`0 0 ${CIRCLE_SIZE} ${CIRCLE_SIZE}`}
    >
      <circle
        className={trackClass}
        cx={CIRCLE_SIZE / 2}
        cy={CIRCLE_SIZE / 2}
        data-slot="progress-circle-track"
        r={CIRCLE_RADIUS}
        strokeWidth={CIRCLE_STROKE_WIDTH}
      />
      <circle
        className={getArcClassName(tone)}
        cx={CIRCLE_SIZE / 2}
        cy={CIRCLE_SIZE / 2}
        data-slot="progress-circle-arc"
        r={CIRCLE_RADIUS}
        strokeDasharray={CIRCLE_CIRCUMFERENCE}
        strokeDashoffset={getArcOffset(percent)}
        strokeLinecap="round"
        strokeWidth={CIRCLE_STROKE_WIDTH}
        style={{ transformOrigin: '50% 50%' }}
      />
    </svg>
  );
}
