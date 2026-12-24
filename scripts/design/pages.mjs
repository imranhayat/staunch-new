// The pages the design artifacts show, and the names designers see for them.
export const PAGES = [
  ['Landing', 'Home'],
  ['AiServices', 'AI services'],
  ['Healthtech', 'Healthtech'],
  ['Edtech', 'Edtech'],
  ['Proptech', 'Proptech'],
  ['OurWork', 'Our work'],
  ['PrivacyPolicy', 'Privacy policy'],
  ['NotFound', 'Not found (404)'],
  ['ComingSoon', 'Coming soon'],
];

export const pageTitle = (key) =>
  PAGES.find(([k]) => k === key)?.[1] ?? `Case study: ${key.replace('CaseStudy_', '')}`;
