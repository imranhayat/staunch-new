import type { NavTone } from '@/shared/layout';
import { BRAND_LOGOS, SITE_NAME } from '@/shared/site';

export function SiteLogo({ tone = 'on-dark' }: { tone?: NavTone }) {
  const logo = tone === 'on-light' ? BRAND_LOGOS.staunch : BRAND_LOGOS.staunchWhite;

  return (
    <a
      aria-label={`${SITE_NAME} home`}
      className="flex h-8 items-center rounded-xs outline-none focus-visible:[box-shadow:var(--shadow-focus)]"
      href="/"
    >
      <img alt="" height={30} src={logo.src} width={126} />
    </a>
  );
}
