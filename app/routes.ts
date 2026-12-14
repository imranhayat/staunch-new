import { index, layout, route, type RouteConfig } from '@react-router/dev/routes';

export default [
  route('design-system', 'routes/design-system.tsx'),

  layout('layouts/marketing/MarketingLayout.tsx', { id: 'marketing' }, [
    index('routes/landing.tsx'),
    route('ai', 'routes/ai.tsx'),
  ]),

  route('*', 'routes/not-found.tsx'),
] satisfies RouteConfig;
