import { VideoLoop } from '@/shared/motion/media';
import { RotatingWord } from '@/shared/motion/text';

import { FOOTER_COPY } from './footer-content';
import { FooterContactForm } from './FooterContactForm';
import { FooterInfo } from './FooterInfo';

export function SiteFooter() {
  return (
    <footer
      aria-labelledby="contact-title"
      className="relative isolate overflow-hidden bg-black px-6 py-16 text-fg-inverse lg:py-30 1176:px-0"
      id="contact"
    >
      <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
        <VideoLoop
          poster="/images/landing/footer-bg.webp"
          preload="none"
          src="/videos/landing/footer-sphere.mp4"
        />
      </div>
      <div className="mx-auto grid max-w-282 grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[1fr_--spacing(138)] lg:gap-8">
        <div className="flex flex-col justify-between gap-12 lg:pb-4">
          <h2
            className="font-display text-display-sm font-medium md:text-display-lg md:leading-16"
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
