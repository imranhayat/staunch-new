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
        <p className="max-w-160 font-display text-heading-md font-medium text-neutral-300">
          {COPY.description}
        </p>
      </SubpageHeader>
      <section className="bg-white px-6 py-16 text-neutral-2200 dark:bg-neutral-2200 dark:text-white lg:py-25">
        <div className="mx-auto flex max-w-238 flex-col items-center gap-8 text-center">
          <p
            aria-hidden
            className="font-display text-120 leading-none font-medium text-primary md:text-200"
          >
            404
          </p>
          <p className="text-heading-sm text-neutral-850 dark:text-neutral-300">{COPY.message}</p>
          <CtaButton
            className="[--_h:var(--size-control-lg)] [--_px:--spacing(6)]"
            href="/"
            size="md"
          >
            {COPY.action}
          </CtaButton>
        </div>
      </section>
    </>
  );
}
