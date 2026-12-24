/** Props for a link that leaves the site: a new tab that cannot reach back into this one. */
export function externalLinkProps(external: boolean | undefined) {
  return external ? ({ rel: 'noopener noreferrer', target: '_blank' } as const) : {};
}
