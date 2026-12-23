import { SubpageHeader } from '@/shared/site';

interface ComingSoonPageProps {
  description: string;
  heading: string;
}

export function ComingSoonPage({ description, heading }: ComingSoonPageProps) {
  return (
    <>
      <SubpageHeader title={heading}>
        <p className="max-w-160 font-display text-heading-md font-medium text-neutral-300">
          {description}
        </p>
      </SubpageHeader>
      <section
        aria-labelledby="coming-soon-title"
        className="bg-white px-6 py-16 text-neutral-2200 dark:bg-neutral-2200 dark:text-white lg:py-25"
      >
        <div className="mx-auto flex max-w-238 flex-col items-center gap-8 text-center">
          <img
            alt="A crane building a new page"
            className="h-auto w-full max-w-102"
            height={393}
            src="/images/coming-soon.svg"
            width={409}
          />
          <div className="flex flex-col gap-2">
            <h2
              className="font-display text-heading-xl font-medium md:text-display-md"
              id="coming-soon-title"
            >
              This page is coming soon
            </h2>
            <p className="text-heading-sm text-neutral-850 dark:text-neutral-300">
              We will be back with it shortly.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
