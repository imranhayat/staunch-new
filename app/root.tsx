import './shared/styles/app.css';

import { NuqsAdapter } from 'nuqs/adapters/react-router/v8';
import { Outlet } from 'react-router';

export { links } from '@/layouts/root/links';
export { RootErrorBoundary as ErrorBoundary } from '@/layouts/root/RootErrorBoundary';
export { RootHydrateFallback as HydrateFallback } from '@/layouts/root/RootHydrateFallback';
export { RootLayout as Layout } from '@/layouts/root/RootLayout';

export default function App() {
  return (
    <NuqsAdapter>
      <Outlet />
    </NuqsAdapter>
  );
}
