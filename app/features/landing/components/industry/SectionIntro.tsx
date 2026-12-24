import type { ReactNode } from 'react';

import { Appear } from '@/shared/motion/reveal';

interface SectionIntroProps {
  description: ReactNode;
  descriptionClassName: string;
  /** Seconds the description waits after the title. */
  descriptionDelay?: number;
  title: ReactNode;
  titleClassName: string;
  /** The section's `aria-labelledby` target. */
  titleId: string;
}

/** The heading and lead line that open a section: both lift into view when they scroll on screen. */
export function SectionIntro({
  description,
  descriptionClassName,
  descriptionDelay = 0.08,
  title,
  titleClassName,
  titleId,
}: SectionIntroProps) {
  return (
    <>
      <Appear as="h2" className={titleClassName} id={titleId} preset="lift" trigger="in-view">
        {title}
      </Appear>
      <Appear
        as="p"
        className={descriptionClassName}
        delay={descriptionDelay}
        preset="lift"
        trigger="in-view"
      >
        {description}
      </Appear>
    </>
  );
}
