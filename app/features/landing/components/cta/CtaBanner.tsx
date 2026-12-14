import { CtaButton } from '@/shared/motion/button';
import { Drift, Sheen } from '@/shared/motion/loop';

import { CTA_COPY } from '../../closing-content';

export function CtaBanner() {
  return (
    <section aria-labelledby="cta-title" className="bg-site-bg-light px-6" id="cta">
      <div className="relative isolate mx-auto flex min-h-[367px] max-w-[1150px] flex-col items-start justify-center overflow-hidden rounded-[30px] bg-site-cta-base p-8 text-fg-inverse md:p-16">
        <Drift className="absolute inset-x-0 -top-[22px] -z-10 h-[409px] w-full">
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
        <div aria-hidden className="absolute inset-0 -z-10 bg-site-brand/75 lg:hidden" />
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
                    : 'size-[54px] rounded-full object-cover'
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
        <div className="mt-8 flex min-h-[63.2px] flex-col lg:h-[63.2px] justify-center font-site-cta">
          <h2
            className="text-[28px] leading-11 font-semibold tracking-[-1px] md:text-[32px]"
            id="cta-title"
          >
            {CTA_COPY.title}
          </h2>
          <p className="mt-1 text-lg leading-[25px]">{CTA_COPY.description}</p>
        </div>
        <CtaButton
          className="mt-8 [--_h:48px] [--_px:24px]"
          href={CTA_COPY.action.href}
          size="md"
          variant="site-white"
        >
          {CTA_COPY.action.label}
        </CtaButton>
      </div>
    </section>
  );
}
