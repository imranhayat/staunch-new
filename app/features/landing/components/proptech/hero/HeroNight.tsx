import { cn } from '@/shared/lib/utils';

const STAR_COUNT = 80;

/** Stars at fixed spots (the same on the server and in the browser), each twinkling on its own beat. */
const STARS = Array.from({ length: STAR_COUNT }, (_, index) => ({
  big: index % 9 === 0,
  delay: (index % 11) * 0.45,
  left: (index * 61.8 + 7) % 100,
  top: ((index * 37.7 + index * index * 3.1) % 94) + 2,
}));

/** Midnight sky behind the hero text: a blue wash with twinkling stars. */
export function HeroNight() {
  return (
    <span aria-hidden className="hero-map-night">
      {STARS.map((star, index) => (
        <i
          className={cn('hero-map-star', star.big ? 'size-0.75' : 'size-0.5')}
          key={index}
          style={{ animationDelay: `${star.delay}s`, left: `${star.left}%`, top: `${star.top}%` }}
        />
      ))}
    </span>
  );
}
