import { LandingPage } from '@/features/landing';
import { SITE_NAME } from '@/shared/site';

import type { Route } from './+types/landing';

export function meta({}: Route.MetaArgs) {
  return [
    { title: `${SITE_NAME} | Scaling businesses with AI and domain expertise` },
    {
      name: 'description',
      content:
        'Building healthcare platforms, AI-powered applications, and custom software solutions for businesses across industries to scale.',
    },
  ];
}

export function links() {
  return ['inter-tight-latin-wght-normal', 'dm-mono-latin-500-normal'].map((name) => ({
    rel: 'preload',
    href: `/fonts/${name}.woff2`,
    as: 'font',
    type: 'font/woff2',
    crossOrigin: 'anonymous' as const,
  }));
}

export default function Landing() {
  return <LandingPage />;
}
