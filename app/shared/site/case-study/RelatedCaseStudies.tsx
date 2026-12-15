import { ArrowUpRightIcon } from '@phosphor-icons/react/ArrowUpRight';

import { HoverZoom } from '@/shared/motion/reveal/hover-zoom';
import { ScrollReveal } from '@/shared/motion/scroll/scroll-reveal';

import { CaseContainer } from './CaseContainer';
import { CaseImg } from './CaseImg';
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

/** "More Case Study." block: two cards with a category pill over a square-ish cover, a round logo, name and one line. */
export function RelatedCaseStudies({
  allHref,
  cases,
  intro,
  title = 'More Case Study.',
}: RelatedCaseStudiesProps) {
  return (
    <CaseContainer className="bg-site-bg-light py-[110px] text-site-text-dark">
      <div className="mb-11 flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-full">
          <h2 className="m-0 text-[56px] leading-[1.21] font-normal tracking-[-0.04em]">{title}</h2>
          <p className="mt-3 mb-0 w-[401px] max-w-full text-[12px] leading-[1.6] text-site-cs-muted">
            {intro}
          </p>
        </div>
        <a
          className="mt-3 inline-flex items-center gap-1 text-[16px] text-site-cs-ink-soft transition-colors hover:text-site-text-dark"
          href={allHref}
        >
          View All
          <ArrowUpRightIcon aria-hidden className="size-4" />
        </a>
      </div>
      <ul className="m-0 flex list-none flex-wrap gap-6 p-0">
        {cases.map((item) => (
          <li className="min-w-0 flex-[1_1_420px]" key={item.href}>
            <ScrollReveal>
              <a className="block" href={item.href}>
                <HoverZoom className="relative aspect-[1.12] rounded-[28px]">
                  <CaseImg className="size-full object-cover" image={item.cover} />
                  <span className="absolute top-[18px] left-[18px] rounded-full bg-site-bg-light/40 px-2.5 py-[5px] text-[14px] text-site-cs-hero-ink">
                    {item.category}
                  </span>
                </HoverZoom>
                <div className="mt-[18px] flex items-center gap-3">
                  <CaseImg
                    className="size-[37px] flex-none rounded-full object-cover"
                    image={item.logo}
                  />
                  <div>
                    <div className="text-[18px]">{item.name}</div>
                    <div className="text-[13px] text-site-cs-muted">{item.summary}</div>
                  </div>
                </div>
              </a>
            </ScrollReveal>
          </li>
        ))}
      </ul>
    </CaseContainer>
  );
}
