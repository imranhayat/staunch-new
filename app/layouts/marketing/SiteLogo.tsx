import { BRAND_LOGOS, SITE_NAME } from '@/shared/site';

export function SiteLogo() {
  return (
    <a
      aria-label={`${SITE_NAME} home`}
      className="flex h-8 items-center rounded-xs outline-none focus-visible:[box-shadow:var(--shadow-focus)]"
      href="/"
    >
      <img alt="" height={30} src={BRAND_LOGOS.staunchWhite.src} width={126} />
    </a>
  );
}
