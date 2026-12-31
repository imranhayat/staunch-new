import { HouseIcon } from '@phosphor-icons/react/House';
import { type CSSProperties, useEffect, useState } from 'react';

import {
  PROPTECH_HERO_COPY,
  PROPTECH_MAP_PINS,
  PROPTECH_SOLUTIONS,
} from '../../../proptech-content';

const { art, moon } = PROPTECH_HERO_COPY.map;
const NEXT_PIN_MS = 8000;

const solutionOf = (id: string) => PROPTECH_SOLUTIONS.find((solution) => solution.id === id);

/**
 * The map and its solution pins. One pin is picked at a time and its card shows the solution's title and copy.
 * The pick moves to the next pin every 8 seconds until the visitor chooses a pin or closes the card (and never
 * moves for a visitor who asked for less motion).
 */
export function HeroMap() {
  const [active, setActive] = useState(0);
  const [chosen, setChosen] = useState(false);

  useEffect(() => {
    if (chosen || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(
      () => setActive((current) => (current + 1) % PROPTECH_MAP_PINS.length),
      NEXT_PIN_MS,
    );
    return () => clearInterval(timer);
  }, [chosen]);

  const pick = (index: number) => {
    setChosen(true);
    setActive(index);
  };
  const pin = PROPTECH_MAP_PINS[active];
  const solution = pin ? solutionOf(pin.id) : undefined;

  return (
    <div className="hero-map-stage">
      <img alt="" aria-hidden className="hero-map-art" decoding="async" src={art} />
      <span aria-hidden className="hero-map-scrim" />
      <img alt="" aria-hidden className="hero-map-moon" height={44} src={moon} width={44} />
      <div className="hero-map-layer">
        {PROPTECH_MAP_PINS.map((entry, index) => (
          <button
            aria-label={solutionOf(entry.id)?.title}
            aria-pressed={index === active}
            className="hero-map-pin"
            key={entry.id}
            onClick={() => pick(index)}
            style={
              {
                '--d': `${index * 0.4}s`,
                '--x': `${entry.x}%`,
                '--y': `${entry.y}%`,
              } as CSSProperties
            }
            type="button"
          >
            <HouseIcon aria-hidden className="size-5" weight="regular" />
          </button>
        ))}
        {pin && solution ? (
          <div
            aria-live="polite"
            className="hero-map-card"
            data-side={pin.x > 45 ? 'left' : 'right'}
            data-v={pin.y > 55 ? 'up' : 'down'}
            key={pin.id}
            style={{ '--x': `${pin.x}%`, '--y': `${pin.y}%` } as CSSProperties}
          >
            <button
              aria-label="Close"
              className="hero-map-close"
              onClick={() => pick(-1)}
              type="button"
            >
              ×
            </button>
            <p className="hero-map-name">{solution.title}</p>
            <p className="hero-map-line">{solution.description}</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
