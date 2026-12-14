import { AiPage } from '@/features/landing';
import { SITE_NAME } from '@/shared/site';

import type { Route } from './+types/ai';

export function meta({}: Route.MetaArgs) {
  return [
    { title: `${SITE_NAME} | AI development services` },
    {
      name: 'description',
      content:
        'We build AI systems that take on real business work, automate complex workflows, and deliver measurable operational outcomes.',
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

export default function Ai() {
  return <AiPage />;
}
