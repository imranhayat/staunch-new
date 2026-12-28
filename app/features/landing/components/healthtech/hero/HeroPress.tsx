import { cn } from '@/shared/lib/utils';
import { Marquee } from '@/shared/motion/loop';

import { DARK_LOGO_FILTER } from '../../../constants';
import { HEALTHTECH_HERO_COPY } from '../../../healthtech-content';

const { press } = HEALTHTECH_HERO_COPY;

/** "As seen in" strip: press logos drifting along the foot of the hero card. */
export function HeroPress() {
  return (
    <div className="mt-12 flex w-full max-md:w-[calc(100%+var(--page-gutter)*2-var(--spacing)*6)] flex-col items-center gap-4 md:absolute md:inset-x-0 md:bottom-6 md:mt-0">
      <p className="text-body-lg font-medium text-neutral-2200 dark:text-white">{press.label}</p>
      <Marquee className="w-full" durationSeconds={32} gapPx={72} pauseOnHover>
        {press.logos.map((logo) => (
          <li className="flex shrink-0 items-center" key={logo.name}>
            <img
              alt={logo.name}
              className={cn('h-12 w-auto md:h-14', DARK_LOGO_FILTER)}
              height={logo.height}
              loading="lazy"
              src={logo.src}
              width={logo.width}
            />
          </li>
        ))}
      </Marquee>
    </div>
  );
}
