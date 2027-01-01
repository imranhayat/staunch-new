import type { CSSProperties } from 'react';

import { BUSINESS_FUNCTIONS } from '../../../custom-software-functions';
import { StaunchMark } from './StaunchMark';

const STEP_DEGREES = 72;
const HALF_STEP_DEGREES = 36;

/** Even functions ride the outer orbit, odd ones the inner; each pair sits half a step apart. */
function startAngle(index: number) {
  return Math.floor(index / 2) * STEP_DEGREES + (index % 2) * HALF_STEP_DEGREES;
}

/** Two hairline orbits around the Staunch mark with the business functions turning on them (outer one way, inner the other). */
export function FunctionOrbits() {
  return (
    <div className="csd-arc">
      <div aria-hidden className="csd-ring" />
      <div aria-hidden className="csd-ring csd-ring-inner" />
      <div aria-hidden className="csd-hub" />
      <div className="csd-core">
        <StaunchMark className="csd-mark" />
      </div>
      <ul aria-label="Business functions we build software for" className="csd-wheel">
        {BUSINESS_FUNCTIONS.map((fn, index) => (
          <li
            className="csd-fn"
            data-orbit={index % 2 ? 'inner' : 'outer'}
            key={fn.name}
            style={{ '--csd-start': `${startAngle(index)}deg` } as CSSProperties}
          >
            <span className="csd-tile" title={fn.name}>
              <svg aria-hidden fill="currentColor" viewBox="0 0 256 256">
                {fn.paths.map(([d, opacity]) => (
                  <path d={d} key={d} opacity={opacity} />
                ))}
              </svg>
              <span className="sr-only">{fn.name}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
