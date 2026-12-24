import type { ValueIcon } from '../../company-content';

const STROKE = 'fill-none stroke-primary-pressed stroke-2 dark:stroke-primary-300';

function Icon({ icon }: { icon: ValueIcon }) {
  switch (icon) {
    case 'star':
      return (
        <path
          className={STROKE}
          d="M140 93l11 25 27 3-20 18 6 27-24-14-24 14 6-27-20-18 27-3z"
          strokeLinejoin="round"
        />
      );
    case 'flame':
      return (
        <path
          className={STROKE}
          d="M142 90c4 20 28 28 28 52a30 30 0 0 1-60 0c0-14 8-20 14-31 2 10 6 14 11 14 8-11 3-22 7-35z"
          strokeLinejoin="round"
        />
      );
    case 'circles':
      return (
        <g className={STROKE}>
          <circle cx="140" cy="115" r="28" />
          <circle cx="122" cy="146" r="28" />
          <circle cx="158" cy="146" r="28" />
        </g>
      );
    case 'bulb':
      return (
        <path
          className={STROKE}
          d="M130 155c0-12-16-18-16-35a26 26 0 0 1 52 0c0 17-16 23-16 35zM130 164h20M134 173h12"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      );
  }
}

/** The art panel's picture: a soft disc with the value's line icon. */
export function ValueArt({ icon }: { icon: ValueIcon }) {
  return (
    <svg aria-hidden className="block h-auto w-full" viewBox="0 0 280 262">
      <circle className="fill-primary-100 dark:fill-primary-a20" cx="140" cy="131" r="64" />
      <Icon icon={icon} />
    </svg>
  );
}
