import type { RelatedCase } from '@/shared/site/case-study';

import { CASE_STUDY_PAGE_PATHS } from '../case-studies/helpers';
import { caseImage } from './images';

export const RELATED_INTRO =
  'More products we designed and built with founders and teams, from first idea to a platform in production.';

export const RELATED_CASES: readonly RelatedCase[] = [
  {
    category: 'Ed Tech',
    cover: caseImage('shared/stellar-gre-cover', 1352, 992, 'Stellar GRE app screens'),
    href: CASE_STUDY_PAGE_PATHS.stellargre,
    logo: caseImage('shared/stellar-gre-logo', 88, 88, 'Stellar GRE logo'),
    name: 'Stellar GRE',
    summary:
      'Designing an empirically validated GRE prep platform that turns studying into quick wins',
  },
  {
    category: 'Health Tech',
    cover: caseImage('shared/parafrugal-cover', 1522, 1150, 'Parafrugal rental platform'),
    href: CASE_STUDY_PAGE_PATHS.parafrugal,
    logo: caseImage('shared/parafrugal-logo', 88, 88, 'Parafrugal logo'),
    name: 'Parafrugal',
    summary: 'An advanced rental platform designed to streamline',
  },
];

export const ALL_CASES_HREF = '/our-work';
