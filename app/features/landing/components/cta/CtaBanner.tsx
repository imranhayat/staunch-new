import { cn } from '@/shared/lib/utils';
import { CtaButton } from '@/shared/motion/button';
import { Drift, Sheen } from '@/shared/motion/loop';

import { CTA_COPY } from '../../closing-content';

interface CtaBannerProps {
  /** Merged over the section's own classes, e.g. to set its outer spacing from the page. */
  className?: string;
  /** Headline, line under it and button; the home page copy by default. */
  copy?: { action: { href: string; label: string }; description: string; title: string };
}

export function CtaBanner({ className, copy = CTA_COPY }: CtaBannerProps) {
  return (
    <section
      aria-labelledby="cta-title"
      className={cn('bg-white px-(--page-gutter) dark:bg-neutral-2200', className)}
      id="cta"
    >
      <div className="relative isolate mx-auto flex min-h-92 w-full max-w-content flex-col items-start justify-center overflow-hidden rounded-4xl bg-neutral-2250 p-8 text-white md:p-16">
        <Drift className="absolute inset-x-0 -top-6 -z-10 h-102 w-full">
          <img
            alt=""
            aria-hidden
            className="size-full object-cover"
            decoding="async"
            height={748}
            loading="lazy"
            src="/images/landing/cta-bg.webp"
            width={2103}
          />
        </Drift>
        <Sheen className="absolute inset-0 -z-10" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-primary/75 lg:hidden" />
        <ul aria-label="Clients" className="flex h-16 items-center">
          {CTA_COPY.avatars.map((avatar, index) => (
            <li
              className="relative -ml-4 first:ml-0"
              key={avatar.src}
              style={{ zIndex: index === 1 ? 1 : 0 }}
            >
              <img
                alt={avatar.alt}
                className={
                  index === 1
                    ? 'size-16 rounded-full object-cover'
                    : 'size-14 rounded-full object-cover'
                }
                decoding="async"
                height={index === 1 ? 64 : 54}
                loading="lazy"
                src={avatar.src}
                width={index === 1 ? 64 : 54}
              />
            </li>
          ))}
        </ul>
        <div className="mt-8 flex min-h-16 flex-col lg:h-16 justify-center font-sans">
          <h2 className="text-h2 font-semibold" id="cta-title">
            {copy.title}
          </h2>
          <p className="mt-1 text-heading-sm leading-6">{copy.description}</p>
        </div>
        <CtaButton
          className="mt-8 [--_h:var(--size-control-lg)] [--_px:--spacing(6)]"
          href={copy.action.href}
          size="md"
          variant="site-white"
        >
          {copy.action.label}
        </CtaButton>
      </div>
    </section>
  );
}
