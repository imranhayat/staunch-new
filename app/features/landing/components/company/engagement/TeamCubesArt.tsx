import { BRAND_LOGOS } from '@/shared/site';

const FACE_LEFT = 'fill-primary-100 dark:fill-primary-a20';
const FACE_RIGHT = 'fill-primary-300 dark:fill-primary-a30';
const FACE_TOP = 'fill-primary-soft dark:fill-primary-a16';
const EDGE = 'stroke-primary-light dark:stroke-primary-450';

/** Three stacked cubes: the client's team below, Staunch's cube with the lotus mark floating on top. */
export function TeamCubesArt({ idPrefix }: { idPrefix: string }) {
  const capTop = `${idPrefix}captop`;
  const glow = `${idPrefix}glow`;
  const markInk = `${idPrefix}markink`;
  const sides = `${idPrefix}sides`;

  return (
    <g>
      <defs>
        <linearGradient id={capTop} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="white" />
          <stop className="[stop-color:var(--color-primary-150)]" offset="1" />
        </linearGradient>
        <linearGradient id={glow} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="white" stopOpacity="0" />
          <stop offset=".5" stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <filter colorInterpolationFilters="sRGB" id={markInk}>
          <feFlood style={{ floodColor: 'var(--color-primary-700)' }} />
          <feComposite in2="SourceAlpha" operator="in" />
        </filter>
        <clipPath id={sides}>
          <path d="M520 135l70 40 70-40v22l-70 40-70-40zM520 171l70 40 70-40v22l-70 40-70-40zM520 207l70 40 70-40v22l-70 40-70-40z" />
        </clipPath>
      </defs>
      <ellipse className="fill-primary" cx="590" cy="272" opacity=".08" rx="78" ry="9" />
      <g className={EDGE} strokeLinejoin="round">
        <path className={FACE_LEFT} d="M520 207l70 40v22l-70-40z" />
        <path className={FACE_RIGHT} d="M590 247l70-40v22l-70 40z" />
        <path className={FACE_TOP} d="M590 167l70 40-70 40-70-40z" />
        <g className="fx-diagram-cube">
          <path className={FACE_LEFT} d="M520 171l70 40v22l-70-40z" />
          <path className={FACE_RIGHT} d="M590 211l70-40v22l-70 40z" />
          <path className={FACE_TOP} d="M590 131l70 40-70 40-70-40z" />
        </g>
      </g>
      <g clipPath={`url(#${sides})`}>
        <rect
          className="fx-diagram-glow"
          fill={`url(#${glow})`}
          height="40"
          width="170"
          x="505"
          y="270"
        />
      </g>
      <g className="fx-diagram-cap">
        <g className="stroke-primary" strokeLinejoin="round">
          <path className="fill-primary-450" d="M520 135l70 40v22l-70-40z" />
          <path className="fill-primary" d="M590 175l70-40v22l-70 40z" />
          <path d="M590 95l70 40-70 40-70-40z" fill={`url(#${capTop})`} />
        </g>
        <g transform="matrix(1 0 0 .62 590 135)">
          <g filter={`url(#${markInk})`}>
            <image
              height="42"
              href={BRAND_LOGOS.staunchMark.src}
              preserveAspectRatio="xMidYMid meet"
              width="52"
              x="-26"
              y="-21"
            />
          </g>
        </g>
      </g>
    </g>
  );
}
