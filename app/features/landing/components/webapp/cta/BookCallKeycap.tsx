import { Link } from 'react-router';

import { cn } from '@/shared/lib/utils';

interface BookCallKeycapProps {
  className?: string;
  href: string;
  label: string;
}

const GUIDE_LINES = ['M68 474L612 793', 'M327 330L871 649', 'M67 583L518 333', 'M421 790L872 540'];

/** A key on a pad whose cap sinks when pressed and springs back; the whole drawing is the link. */
export function BookCallKeycap({ className, href, label }: BookCallKeycapProps) {
  return (
    <Link
      aria-label={label}
      className={cn(
        'web-keycap block rounded-3xl outline-none focus-visible:shadow-focus',
        className,
      )}
      to={href}
    >
      <svg aria-hidden className="block h-auto w-full" viewBox="40 270 880 500">
        <g
          className="stroke-white"
          fill="none"
          strokeDasharray="0 14"
          strokeLinecap="round"
          strokeOpacity=".55"
          strokeWidth="4"
        >
          {GUIDE_LINES.map((d) => (
            <path d={d} key={d} />
          ))}
        </g>
        <path
          className="fill-white stroke-white"
          d="M192 547Q163 530 193 513L392 403Q422 386 451 403L747 576Q776 593 746 610L547 720Q517 737 488 720Z"
          fillOpacity=".18"
          strokeWidth="3"
        />
        <clipPath id="web-app-keycap-clip">
          <path d="M0 0H960V590H743L512 718L196 533H0Z" />
        </clipPath>
        <g clipPath="url(#web-app-keycap-clip)">
          <g className="web-keycap-cap stroke-neutral-1450" strokeLinejoin="round" strokeWidth="3">
            <path className="fill-white" d="M225 408L196 533L512 718L512 560Z" />
            <path className="fill-neutral-250" d="M512 560L512 718L743 590L708 465Z" />
            <path
              className="fill-white"
              d="M251 423Q225 408 251 393L394 313Q420 298 446 313L682 450Q708 465 682 480L538 560Q512 575 486 560Z"
            />
            <text
              className="fill-neutral-1450 font-display font-medium"
              dominantBaseline="central"
              fontSize="52"
              stroke="none"
              textAnchor="middle"
              transform="matrix(0.864 0.503 -0.871 0.491 466 437)"
            >
              {label}
            </text>
          </g>
        </g>
      </svg>
    </Link>
  );
}
