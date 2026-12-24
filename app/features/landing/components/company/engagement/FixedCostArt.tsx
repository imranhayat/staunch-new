const BARS = [
  { fill: 168, y: 92 },
  { fill: 184, y: 124 },
  { fill: 196, y: 156 },
  { fill: 194, y: 188 },
  { fill: 190, y: 220 },
] as const;
const PULSE_STAGGER_SECONDS = 0.7;

/** Five budget bars, each filled almost to its limit and breathing slowly. */
export function FixedCostArt({ idPrefix }: { idPrefix: string }) {
  const fillId = `${idPrefix}barfill`;

  return (
    <g transform="translate(89 0)">
      <defs>
        <pattern
          height="6"
          id={fillId}
          patternTransform="rotate(45)"
          patternUnits="userSpaceOnUse"
          width="6"
        >
          <rect className="fill-primary-300 dark:fill-primary-a35" height="6" width="6" />
          <path
            className="stroke-primary-450/50 dark:stroke-primary-450"
            d="M0 0V6"
            strokeWidth="2"
          />
        </pattern>
      </defs>
      {BARS.map((bar, index) => (
        <g key={bar.y}>
          <rect
            className="fill-white stroke-primary-150 dark:fill-white-a05 dark:stroke-white-a20"
            height="22"
            rx="2"
            width="216"
            y={bar.y}
          />
          <rect
            className="fx-diagram-bar stroke-primary-450"
            fill={`url(#${fillId})`}
            height="22"
            rx="2"
            style={{ animationDelay: `${-index * PULSE_STAGGER_SECONDS}s` }}
            width={bar.fill}
            y={bar.y}
          />
        </g>
      ))}
    </g>
  );
}
