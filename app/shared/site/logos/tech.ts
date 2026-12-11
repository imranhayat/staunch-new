import type { SiteAsset } from './types';

export const TECH_LOGOS = {
  django: { height: 24.7, src: '/logos/tech/django.svg', width: 19.5 },
  firebase: { height: 30.5, src: '/logos/tech/firebase.svg', width: 24.5 },
  javascript: { height: 824, src: '/logos/tech/javascript.svg', width: 824 },
  mongodb: { height: 824, src: '/logos/tech/mongodb.svg', width: 824 },
  mongodbLeaf: { height: 28.8, src: '/logos/tech/mongodb-leaf.svg', width: 13.4 },
  nextjs: { height: 33, src: '/logos/tech/nextjs.svg', width: 33 },
  postgresql: { height: 821.8, src: '/logos/tech/postgresql.svg', width: 797.8 },
  python: { height: 721, src: '/logos/tech/python.svg', width: 721 },
  rails: { height: 30.5, src: '/logos/tech/rails.svg', width: 82.3 },
  react: { height: 735.8, src: '/logos/tech/react.svg', width: 824 },
  ruby: { height: 33, src: '/logos/tech/ruby.svg', width: 33.1 },
} as const satisfies Record<string, SiteAsset>;
