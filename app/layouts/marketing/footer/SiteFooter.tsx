import { VideoLoop } from '@/shared/motion/media';
import { RotatingWord } from '@/shared/motion/text';

import { FOOTER_COPY } from './footer-content';
import { FooterContactForm } from './FooterContactForm';
import { FooterInfo } from './FooterInfo';

export function SiteFooter() {
  return (
    <footer
      aria-labelledby="contact-title"
      className="relative isolate overflow-hidden bg-site-bg-dark px-6 py-16 text-fg-inverse lg:py-[120px] min-[1176px]:px-0"
      id="contact"
    >
      <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
        <VideoLoop
          poster="/images/landing/footer-bg.webp"
          preload="none"
          src="/videos/landing/footer-sphere.mp4"
        />
      </div>
      <div className="mx-auto grid max-w-[1128px] grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[1fr_552px] lg:gap-8">
        <div className="flex flex-col justify-between gap-12 lg:pb-4">
          <h2
            className="font-site-heading text-site-hero-sm font-medium md:text-site-display md:leading-16"
            id="contact-title"
          >
            {FOOTER_COPY.titleLead}
            <br />
            <RotatingWord words={FOOTER_COPY.titleAccent} />
            <br />
            {FOOTER_COPY.titleTail}
          </h2>
          <FooterInfo />
        </div>
        <FooterContactForm />
      </div>
    </footer>
  );
}
