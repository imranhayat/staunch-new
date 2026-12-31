import { cn } from '@/shared/lib/utils';
import { CtaButton } from '@/shared/motion/button';

import { CTA_COPY } from '../../closing-content';
import { CtaCard } from './CtaCard';

interface CtaBannerProps {
  /** Merged over the section's own classes, e.g. to set its outer spacing from the page. */
  className?: string;
}

export function CtaBanner({ className }: CtaBannerProps) {
  return (
    <section
      aria-labelledby="cta-title"
      className={cn('bg-white px-(--page-gutter) dark:bg-neutral-2200', className)}
      id="cta"
    >
      <CtaCard description={CTA_COPY.description} title={CTA_COPY.title} titleId="cta-title">
        <CtaButton
          className="mt-8 [--_h:var(--size-control-lg)] [--_px:--spacing(6)]"
          href={CTA_COPY.action.href}
          size="md"
          variant="site-white"
        >
          {CTA_COPY.action.label}
        </CtaButton>
      </CtaCard>
    </section>
  );
}
