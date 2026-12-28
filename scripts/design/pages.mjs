// The pages the design artifacts show, and the names designers see for them.
export const PAGES = [
  ['Landing', 'Home'],
  ['AiServices', 'AI services'],
  ['Healthtech', 'Healthtech'],
  ['Edtech', 'Edtech'],
  ['Proptech', 'Proptech'],
  ['Company', 'About us'],
];

export const pageTitle = (key) =>
  PAGES.find(([k]) => k === key)?.[1] ?? `Case study: ${key.replace('CaseStudy_', '')}`;
