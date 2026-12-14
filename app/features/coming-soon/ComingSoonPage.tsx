import { SubpageHeader } from '@/shared/site';

interface ComingSoonPageProps {
  description: string;
  heading: string;
}

export function ComingSoonPage({ description, heading }: ComingSoonPageProps) {
  return (
    <>
      <SubpageHeader title={heading}>
        <p className="max-w-[640px] font-site-heading text-site-heading-sm font-medium text-site-text-light">
          {description}
        </p>
      </SubpageHeader>
      <section
        aria-labelledby="coming-soon-title"
        className="bg-site-bg-light px-6 py-16 text-site-text-dark lg:py-[100px]"
      >
        <div className="mx-auto flex max-w-[952px] flex-col items-center gap-8 text-center">
          <img
            alt="A crane building a new page"
            className="h-auto w-full max-w-[409px]"
            height={393}
            src="/images/coming-soon.svg"
            width={409}
          />
          <div className="flex flex-col gap-2">
            <h2
              className="font-site-heading text-site-heading-lg font-medium md:text-site-display-sm"
              id="coming-soon-title"
            >
              This page is coming soon
            </h2>
            <p className="text-site-body-lg text-site-text-medium">
              We will be back with it shortly.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
