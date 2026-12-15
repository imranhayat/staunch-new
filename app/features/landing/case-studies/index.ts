import type { CaseStudy } from '../industry-types';
import { AI_CASE_STUDIES } from './ai';
import { EDTECH_CASE_STUDIES } from './edtech';
import { HEALTHTECH_CASE_STUDIES } from './healthtech';
import { PROPTECH_CASE_STUDIES } from './proptech';

const ALL_CASE_STUDIES = [
  ...HEALTHTECH_CASE_STUDIES,
  ...PROPTECH_CASE_STUDIES,
  ...EDTECH_CASE_STUDIES,
  ...AI_CASE_STUDIES,
] as const;

export type CaseStudyId = (typeof ALL_CASE_STUDIES)[number]['id'];

const BY_ID = new Map<string, CaseStudy>(ALL_CASE_STUDIES.map((study) => [study.id, study]));

/** Returns the registered case studies for `ids`, in the order given. */
export function pickCaseStudies(ids: readonly CaseStudyId[]): readonly CaseStudy[] {
  return ids.map((id) => {
    const study = BY_ID.get(id);
    if (!study) throw new Error(`Unknown case study: ${id}`);
    return study;
  });
}

/** Every case study card, in the order the Our work page lists them. */
export const ALL_CASE_STUDY_CARDS: readonly CaseStudy[] = ALL_CASE_STUDIES;
