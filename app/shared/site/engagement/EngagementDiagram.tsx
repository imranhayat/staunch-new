import type { ComponentType } from 'react';

import { EvolvingTilesArt } from './EvolvingTilesArt';
import { FixedCostArt } from './FixedCostArt';
import { TeamCubesArt } from './TeamCubesArt';

const COLUMN_WIDTH = 1180 / 3;
const HEIGHT = 330;
/** Each illustration is cropped to its own height when it stands alone, so the gap under it is even. */
const NARROW_HEIGHT = [250, 290, 265] as const;

const COLUMNS: readonly {
  Art: ComponentType<{ idPrefix: string }>;
  label: string;
  x: number;
}[] = [
  { Art: FixedCostArt, label: 'Defined scope', x: 197 },
  { Art: TeamCubesArt, label: 'Your team + Staunch', x: 590 },
  { Art: EvolvingTilesArt, label: 'Evolving needs', x: 983 },
];

function Caption({ label, x }: { label: string; x: number }) {
  return (
    <text
      className="fill-neutral-1800 font-label dark:fill-white"
      fontSize="13"
      letterSpacing="1.6"
      textAnchor="middle"
      x={x}
      y="46"
    >
      {label.toUpperCase()}
    </text>
  );
}

/** The three engagement models drawn on one 1180 by 330 canvas, as the design lays them out. */
export function EngagementDiagram({ className }: { className?: string }) {
  return (
    <svg
      aria-label="Illustrations of a defined scope, your team joined by Staunch, and evolving needs"
      className={className}
      role="img"
      viewBox={`0 0 1180 ${HEIGHT}`}
    >
      {COLUMNS.map(({ Art, label, x }) => (
        <g key={label}>
          <Caption label={label} x={x} />
          <Art idPrefix={`engagement-wide-${x}-`} />
        </g>
      ))}
    </svg>
  );
}

/** One model on its own, cropped out of the same canvas, for screens too narrow for three columns. */
export function EngagementColumnDiagram({
  className,
  index,
}: {
  className?: string;
  index: number;
}) {
  const { Art, label, x } = COLUMNS[index] ?? COLUMNS[0];

  return (
    <svg
      aria-label={label}
      className={className}
      role="img"
      viewBox={`${x - COLUMN_WIDTH / 2} 0 ${COLUMN_WIDTH} ${NARROW_HEIGHT[index] ?? HEIGHT}`}
    >
      <Caption label={label} x={x} />
      <Art idPrefix={`engagement-narrow-${x}-`} />
    </svg>
  );
}
