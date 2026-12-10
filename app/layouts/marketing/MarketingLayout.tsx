import { Outlet } from 'react-router';

import { SiteFooter } from './footer/SiteFooter';
import { SiteNavbar } from './SiteNavbar';

export function MarketingLayout() {
  return (
    <div
      className="relative min-h-dvh bg-site-bg-dark font-body text-fg-inverse"
      data-site="staunch"
    >
      <a
        className="sr-only rounded-sm bg-site-brand px-4 py-2 font-site-mono text-site-label-sm text-fg-inverse uppercase focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-(--z-modal) focus:outline-none focus:[box-shadow:var(--shadow-focus)]"
        href="#main"
      >
        Skip to content
      </a>
      <SiteNavbar />
      <main id="main">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  );
}

export default MarketingLayout;
