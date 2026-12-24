import { ENGAGEMENT_TILES, type EngagementTile } from '../../../engagement-tiles';

const TILE_RADIUS = 9;
const SQUARE_SIDE = 17;
const DIAMOND_HALF = 11;

function TileShape({ fill, tile }: { fill: string; tile: EngagementTile }) {
  const common = {
    className: 'stroke-primary-300 dark:stroke-primary-450',
    fill:
      tile.fill === 'hatch' ? fill : tile.fill === 'solid' ? 'var(--color-primary-100)' : 'none',
    strokeWidth: 1.2,
  };

  if (tile.shape === 'circle') {
    return <circle {...common} cx={tile.x} cy={tile.y} r={TILE_RADIUS} />;
  }

  if (tile.shape === 'square') {
    return (
      <rect
        {...common}
        height={SQUARE_SIDE}
        rx="2"
        width={SQUARE_SIDE}
        x={tile.x - SQUARE_SIDE / 2}
        y={tile.y - SQUARE_SIDE / 2}
      />
    );
  }

  const { x, y } = tile;

  return (
    <path
      {...common}
      d={`M${x} ${y - DIAMOND_HALF}l${DIAMOND_HALF} ${DIAMOND_HALF}-${DIAMOND_HALF} ${DIAMOND_HALF}-${DIAMOND_HALF}-${DIAMOND_HALF}z`}
    />
  );
}

/** A grid of circles, diamonds and squares, each fading in and out on its own beat: needs that keep changing. */
export function EvolvingTilesArt({ idPrefix }: { idPrefix: string }) {
  const hatchId = `${idPrefix}hatch`;

  return (
    <g transform="translate(849 0)">
      <defs>
        <pattern
          height="5"
          id={hatchId}
          patternTransform="rotate(45)"
          patternUnits="userSpaceOnUse"
          width="5"
        >
          <rect className="fill-primary-100 dark:fill-primary-a20" height="5" width="5" />
          <path className="stroke-primary-450" d="M0 0V5" strokeWidth="1.5" />
        </pattern>
      </defs>
      {ENGAGEMENT_TILES.map((tile) => (
        <g
          className="fx-diagram-tile"
          key={`${tile.x}-${tile.y}`}
          style={{ animationDelay: `-${tile.delay}s`, animationDuration: `${tile.duration}s` }}
        >
          <TileShape fill={`url(#${hatchId})`} tile={tile} />
        </g>
      ))}
    </g>
  );
}
