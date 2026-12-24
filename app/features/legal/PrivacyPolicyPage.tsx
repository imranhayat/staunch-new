import { SubpageHeader, SubpageSection } from '@/shared/site';

import { PRIVACY_SECTIONS, PRIVACY_TITLE } from './privacy-content';

export function PrivacyPolicyPage() {
  return (
    <>
      <SubpageHeader title={PRIVACY_TITLE} />
      <SubpageSection as="div">
        <div className="mx-auto flex max-w-200 flex-col gap-10">
          {PRIVACY_SECTIONS.map((section, index) => (
            <section
              aria-labelledby={`privacy-${index}`}
              className="flex flex-col gap-3"
              key={section.heading}
            >
              <h2 className="font-display text-heading-xl font-medium" id={`privacy-${index}`}>
                {section.heading}
              </h2>
              <p className="text-heading-sm text-neutral-850 dark:text-neutral-300">
                {section.body}
              </p>
            </section>
          ))}
        </div>
      </SubpageSection>
    </>
  );
}
