import { data } from 'react-router';

import { ComingSoonPage } from '@/features/coming-soon';
import { CaseStudyPage, getCaseStudy, getComingSoonCaseStudy } from '@/features/landing';
import { SiteNotFoundPage } from '@/features/not-found';
import type { NavToneHandle } from '@/shared/layout';
import {
  breadcrumbSchema,
  buildMeta,
  buildNoIndexMeta,
  CASE_STUDY_SEO,
  organizationSchema,
  SEO_PAGES,
} from '@/shared/seo';
import { SITE_NAME } from '@/shared/site';

import type { Route } from './+types/case-study';

export function loader({ params }: Route.LoaderArgs) {
  const study = getCaseStudy(params.slug);

  if (study || getComingSoonCaseStudy(params.slug)) {
    return { slug: params.slug };
  }

  return data({ slug: null }, { status: 404 });
}

export const handle = {
  navTone: (data) => {
    const slug = (data as { slug: string | null } | undefined)?.slug;

    return slug && getCaseStudy(slug) ? 'on-light' : 'on-dark';
  },
} satisfies NavToneHandle;

export function meta({ params }: Route.MetaArgs) {
  const study = getCaseStudy(params.slug);

  const comingSoon = getComingSoonCaseStudy(params.slug);

  if (comingSoon) {
    return buildNoIndexMeta(
      `${comingSoon.name} Case Study | ${SITE_NAME}`,
      `${comingSoon.name}: ${comingSoon.summary}. This case study is coming soon.`,
    );
  }

  if (!study) {
    return buildNoIndexMeta(
      `Page Not Found | ${SITE_NAME}`,
      "The page you're looking for doesn't exist or may have moved.",
    );
  }

  const page = CASE_STUDY_SEO[study.slug];

  return buildMeta(page, {
    jsonLd: [
      organizationSchema,
      breadcrumbSchema([
        { name: 'Home', path: SEO_PAGES.home.path },
        { name: 'Case studies', path: '/industries' },
        { name: study.hero.title, path: page.path },
      ]),
    ],
  });
}

export function links() {
  return ['inter-tight-latin-wght-normal', 'dm-mono-latin-500-normal'].map((name) => ({
    rel: 'preload',
    href: `/fonts/${name}.woff2`,
    as: 'font',
    type: 'font/woff2',
    crossOrigin: 'anonymous' as const,
  }));
}

export default function CaseStudy({ params }: Route.ComponentProps) {
  const study = getCaseStudy(params.slug);

  const comingSoon = getComingSoonCaseStudy(params.slug);

  if (study) {
    return <CaseStudyPage study={study} />;
  }

  return comingSoon ? (
    <ComingSoonPage description={comingSoon.summary} heading={`${comingSoon.name} case study`} />
  ) : (
    <SiteNotFoundPage />
  );
}
