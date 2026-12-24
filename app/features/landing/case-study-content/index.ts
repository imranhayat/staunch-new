import { BACKOPS } from './backops';
import { BLIV } from './bliv';
import { HOMEBLDR } from './homebldr';
import { INSTASHOWING } from './instashowing';
import { KARPA } from './karpa';
import { SAFERHEALTH } from './saferhealth';
import type { CaseStudyContent, CaseStudySlug } from './types';

export type { CaseStudyContent, CaseStudySlug } from './types';

const CASE_STUDIES: Record<CaseStudySlug, CaseStudyContent> = {
  backops: BACKOPS,
  bliv: BLIV,
  homebldr: HOMEBLDR,
  instashowing: INSTASHOWING,
  karpa: KARPA,
  saferhealth: SAFERHEALTH,
};

export const CASE_STUDY_SLUGS = Object.keys(CASE_STUDIES) as CaseStudySlug[];

export function getCaseStudy(slug: string | undefined): CaseStudyContent | undefined {
  return slug && slug in CASE_STUDIES ? CASE_STUDIES[slug as CaseStudySlug] : undefined;
}
