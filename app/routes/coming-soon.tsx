import { data } from 'react-router';

import { ComingSoonPage } from '@/features/coming-soon';
import { buildMeta, findPlaceholderPage } from '@/shared/seo';

import type { Route } from './+types/coming-soon';

export function loader({ request }: Route.LoaderArgs) {
  // A click on a link asks for `<path>.data`; the page is the same path without that suffix.
  const page = findPlaceholderPage(new URL(request.url).pathname.replace(/\.data$/, ''));

  if (!page) {
    throw data(null, { status: 404 });
  }

  return page;
}

export function meta({ loaderData }: Route.MetaArgs) {
  return loaderData ? buildMeta(loaderData) : [];
}

export default function ComingSoon({ loaderData }: Route.ComponentProps) {
  return <ComingSoonPage description={loaderData.description} heading={loaderData.heading} />;
}
