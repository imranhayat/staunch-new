/** Case studies whose page is not built yet. Each has its own URL that shows a "coming soon" notice. */
export const COMING_SOON_CASE_STUDIES = {
  backops: { name: 'BackOps', summary: 'Intelligent Supply Chain Automation' },
  fiverr: { name: 'Fiverr AI Tool', summary: 'Turning social content into monetized blog posts' },
  parafrugal: { name: 'Parafrugal', summary: 'An advanced rental platform designed to streamline' },
  repairpricer: {
    name: 'Resolv by Repair Pricer',
    summary: 'Turning home inspections into actionable repair estimates',
  },
  saferhealth: { name: 'Safer Health', summary: 'Pharmacy partner' },
  scholarden: {
    name: 'ScholarDen',
    summary: 'Simplifying the Path to International Education',
  },
  sonarrx: { name: 'SonarRx', summary: 'A healthcare marketplace for providers and patients' },
  sparrowell: { name: 'Sparrowell', summary: 'Care management and patient portals' },
  stellargre: { name: 'StellarGRE', summary: 'Rethinking How Students Prepare for the GRE' },
  writenow: { name: 'Write Now AI', summary: 'From property inspections to carrier-ready reports' },
} as const;

export type ComingSoonSlug = keyof typeof COMING_SOON_CASE_STUDIES;

export function getComingSoonCaseStudy(slug: string | undefined) {
  return slug && slug in COMING_SOON_CASE_STUDIES
    ? COMING_SOON_CASE_STUDIES[slug as ComingSoonSlug]
    : undefined;
}
