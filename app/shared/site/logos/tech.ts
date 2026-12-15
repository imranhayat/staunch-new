import type { SiteAsset } from './types';

/** White variants of every file in `public/logos/tech`, for dark tiles. The coloured originals stay beside them. */
export const TECH_LOGOS = {
  aws: { height: 24, src: '/logos/tech/white/aws.svg', width: 24 },
  django: { height: 24.7, src: '/logos/tech/white/django.svg', width: 19.5 },
  firebase: { height: 30.5, src: '/logos/tech/white/firebase.svg', width: 24.5 },
  javascript: { height: 824, src: '/logos/tech/white/javascript.svg', width: 824 },
  mongodb: { height: 824, src: '/logos/tech/white/mongodb.svg', width: 824 },
  mongodbLeaf: { height: 28.8, src: '/logos/tech/white/mongodb-leaf.svg', width: 13.4 },
  nextjs: { height: 33, src: '/logos/tech/white/nextjs.svg', width: 33 },
  postgresql: { height: 821.8, src: '/logos/tech/white/postgresql.svg', width: 797.8 },
  python: { height: 721, src: '/logos/tech/white/python.svg', width: 721 },
  rails: { height: 180, src: '/logos/tech/white/rails.svg', width: 292 },
  react: { height: 735.8, src: '/logos/tech/white/react.svg', width: 824 },
  ruby: { height: 33, src: '/logos/tech/white/ruby.svg', width: 33.1 },
} as const satisfies Record<string, SiteAsset>;
