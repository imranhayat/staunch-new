import { VideoLoop } from '@/shared/motion/media';
import { RotatingWord } from '@/shared/motion/text';

import { FOOTER_COPY } from './footer-content';
import { FooterContactForm } from './FooterContactForm';
import { FooterInfo } from './FooterInfo';
import { FooterNavLinks } from './FooterNavLinks';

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
      {/* One column on phones (title, form, info, links); from 1024px the form fills the right column. */}
      <div className="mx-auto grid max-w-282 grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[1fr_--spacing(138)] lg:grid-rows-[auto_1fr_auto] lg:gap-x-8 lg:gap-y-10">
        <h2
          className="font-display text-display-sm font-medium md:text-display-lg md:leading-16 lg:col-start-1 lg:row-start-1"
          id="contact-title"
        >
          {FOOTER_COPY.titleLead}
          <br />
          <RotatingWord words={FOOTER_COPY.titleAccent} />
          <br />
          {FOOTER_COPY.titleTail}
        </h2>
        <div className="max-lg:order-3 lg:col-start-1 lg:row-start-2 lg:self-end">
          <FooterInfo />
        </div>
        <div className="max-lg:order-2 lg:col-start-2 lg:row-span-3 lg:row-start-1">
          <FooterContactForm />
        </div>
        <div className="max-lg:order-4 lg:col-start-1 lg:row-start-3">
          <FooterNavLinks label={FOOTER_COPY.linksLabel} />
        </div>
      </div>
    </footer>
  );
}
