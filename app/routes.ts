import { index, layout, route, type RouteConfig } from '@react-router/dev/routes';

import { PLACEHOLDER_PAGES } from './shared/seo/placeholder-pages';

export default [
  route('design-system', 'routes/design-system.tsx'),

  layout('layouts/marketing/MarketingLayout.tsx', { id: 'marketing' }, [
    index('routes/landing.tsx'),
    route('services/ai-development-services', 'routes/ai.tsx'),
    route('services/web-app-development', 'routes/web-app.tsx'),
    route('services/mobile-app-development', 'routes/mobile-app.tsx'),
    route('services/custom-software-development', 'routes/custom-software.tsx'),
    route('industries/healthtech', 'routes/healthtech.tsx'),
    route('industries/edtech', 'routes/edtech.tsx'),
    route('industries/proptech', 'routes/proptech.tsx'),
    route('our-work', 'routes/our-work.tsx'),
    route('company', 'routes/company.tsx'),
    route('case-studies/:slug', 'routes/case-study.tsx'),
    route('privacy-policy', 'routes/privacy-policy.tsx'),
    ...PLACEHOLDER_PAGES.map((page) =>
      route(page.path.slice(1), 'routes/coming-soon.tsx', { id: `coming-soon${page.path}` }),
    ),
    route('*', 'routes/not-found.tsx'),
  ]),

  route('sitemap.xml', 'routes/sitemap.tsx'),
] satisfies RouteConfig;
