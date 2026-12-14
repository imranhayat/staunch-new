import { CtaButton } from '@/shared/motion/button';
import { SubpageHeader } from '@/shared/site';

const COPY = {
  action: 'Back to home',
  description: "The page you're looking for doesn't exist or may have moved.",
  message: 'Try the home page, or use the menu to find your way.',
  title: 'Page not found',
} as const;

export function SiteNotFoundPage() {
  return (
    <>
      <SubpageHeader title={COPY.title}>
        <p className="max-w-[640px] font-site-heading text-site-heading-sm font-medium text-site-text-light">
          {COPY.description}
        </p>
      </SubpageHeader>
      <section className="bg-site-bg-light px-6 py-16 text-site-text-dark lg:py-[100px]">
        <div className="mx-auto flex max-w-[952px] flex-col items-center gap-8 text-center">
          <p
            aria-hidden
            className="font-site-heading text-[120px] leading-none font-medium text-site-brand md:text-[200px]"
          >
            404
          </p>
          <p className="text-site-body-lg text-site-text-medium">{COPY.message}</p>
          <CtaButton className="[--_h:48px] [--_px:24px]" href="/" size="md">
            {COPY.action}
          </CtaButton>
        </div>
      </section>
    </>
  );
}
