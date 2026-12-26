import { ArrowUpRightIcon } from '@phosphor-icons/react/ArrowUpRight';
import { Link } from 'react-router';

import { HoverZoom } from '@/shared/motion/reveal/hover-zoom';
import { ScrollReveal } from '@/shared/motion/scroll/scroll-reveal';

import { CaseContainer } from './CaseContainer';
import { CaseImg } from './CaseImg';
import { CaseTag } from './CaseTag';
import type { CaseImage } from './types';

export type RelatedCase = {
  category: string;
  cover: CaseImage;
  href: string;
  logo: CaseImage;
  name: string;
  summary: string;
};

export type RelatedCaseStudiesProps = {
  title?: string;
  intro: string;
  cases: readonly RelatedCase[];
  allHref: string;
};

/** "More Case Studies" block: two cards with a category pill over a square-ish cover, a round logo, name and one line. */
export function RelatedCaseStudies({
  allHref,
  cases,
  intro,
  title = 'More Case Studies',
}: RelatedCaseStudiesProps) {
  return (
    <CaseContainer className="bg-white py-28 text-neutral-2200 dark:bg-neutral-2200 dark:text-white">
      <div className="mb-11 flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-full">
          <h2 className="m-0 text-display-lg leading-[1.21] font-normal tracking-[-0.04em]">
            {title}
          </h2>
          <p className="mt-3 mb-0 w-100 max-w-full text-body-sm leading-[1.6] text-neutral-650 dark:text-neutral-600">
            {intro}
          </p>
        </div>
        <Link
          className="mt-3 inline-flex items-center gap-1 rounded-sm text-body-lg text-neutral-650 transition-colors outline-none hover:text-neutral-2200 focus-visible:text-neutral-2200 focus-visible:shadow-focus dark:hover:text-white dark:focus-visible:text-white"
          to={allHref}
        >
          View All
          <ArrowUpRightIcon aria-hidden className="size-4" />
        </Link>
      </div>
      <ul className="m-0 flex list-none flex-wrap gap-6 p-0">
        {cases.map((item) => (
          <li className="min-w-0 grow shrink basis-105" key={item.href}>
            <ScrollReveal>
              <Link
                className="block rounded-3xl outline-none focus-visible:shadow-focus"
                to={item.href}
              >
                <HoverZoom className="relative aspect-[1.12] rounded-3xl">
                  <CaseImg className="size-full object-cover" image={item.cover} />
                  <CaseTag className="absolute top-5 left-5">{item.category}</CaseTag>
                </HoverZoom>
                <div className="mt-5 flex items-center gap-3">
                  <CaseImg
                    className="size-9 flex-none rounded-full object-cover"
                    image={item.logo}
                  />
                  <div>
                    <div className="text-heading-sm">{item.name}</div>
                    <div className="text-body-base text-neutral-600">{item.summary}</div>
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          </li>
        ))}
      </ul>
    </CaseContainer>
  );
}
