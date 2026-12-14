import { SubpageHeader } from '@/shared/site';

import { PRIVACY_SECTIONS, PRIVACY_TITLE } from './privacy-content';

export function PrivacyPolicyPage() {
  return (
    <>
      <SubpageHeader title={PRIVACY_TITLE} />
      <div className="bg-site-bg-light px-6 py-16 text-site-text-dark lg:py-[100px]">
        <div className="mx-auto flex max-w-[800px] flex-col gap-10">
          {PRIVACY_SECTIONS.map((section, index) => (
            <section
              aria-labelledby={`privacy-${index}`}
              className="flex flex-col gap-3"
              key={section.heading}
            >
              <h2
                className="font-site-heading text-site-heading-lg font-medium"
                id={`privacy-${index}`}
              >
                {section.heading}
              </h2>
              <p className="text-site-body-lg text-site-text-medium">{section.body}</p>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
