import { Link, Outlet } from 'react-router';

import { SiteFooter } from './footer/SiteFooter';
import { SiteNavbar } from './SiteNavbar';

export { links } from './links';

export function MarketingLayout() {
  return (
    <div className="relative min-h-dvh bg-black font-body text-white" data-site="staunch">
      <Link
        className="sr-only rounded-sm bg-primary px-4 py-2 font-label text-body-base text-white uppercase focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-(--z-modal) focus:outline-none focus:[box-shadow:var(--shadow-focus)]"
        to="#main"
      >
        Skip to content
      </Link>
      <SiteNavbar />
      <main id="main">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  );
}

export default MarketingLayout;
