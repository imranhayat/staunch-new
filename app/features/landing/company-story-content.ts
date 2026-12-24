const IMAGES = '/images/about';

export type StoryCover = { kind: 'photo'; src: string } | { kind: 'glow' } | { kind: 'hatch' };

export interface StoryChapter {
  cover: StoryCover;
  /** Colour of the spine that shows while the book is open. */
  spine: 'bright' | 'dark' | 'deep';
  text: string;
  title: string;
  tags: string;
  year: string;
}

export const STORY_COPY = {
  action: { close: 'Back to the ring', open: 'Open the chapters' },
  description: 'From one person and one laptop to an engineering partner for US healthcare.',
  id: 'story',
  lead: 'Our',
  tail: 'story',
} as const;

export const STORY_CHAPTERS: readonly StoryChapter[] = [
  {
    cover: { kind: 'photo', src: `${IMAGES}/summit.webp` },
    tags: 'Founder-led · First steps',
    text: 'Started with one person and one laptop. Our CEO Sohail Aslam laid the foundation alone, joined by two batchmates a couple of months down the road.',
    title: 'One person, one laptop',
    spine: 'deep',
    year: '2017',
  },
  {
    cover: { kind: 'photo', src: `${IMAGES}/client.webp` },
    tags: 'Bigger teams · Enterprise software',
    text: 'While the world slowed down, we kept shipping. Bigger teams. More complex projects. We refined our processes and strengthened our ability to deliver enterprise-level software.',
    title: 'We kept shipping',
    spine: 'dark',
    year: '2020',
  },
  {
    cover: { kind: 'glow' },
    tags: 'US healthcare · HIPAA · EHR',
    text: 'We stopped trying to be everything to everyone. We went deep into US healthcare, building secure, HIPAA compliant platforms and EHR systems.',
    title: 'All in on US healthcare',
    spine: 'bright',
    year: '2022',
  },
  {
    cover: { kind: 'photo', src: `${IMAGES}/bliv.webp` },
    tags: 'Engineering backbone · Long-term',
    text: 'We became the engineering backbone behind multiple healthcare businesses. Our clients stopped seeing us as a vendor and started treating us as their own team.',
    title: 'Part of our clients’ teams',
    spine: 'deep',
    year: '2024',
  },
  {
    cover: { kind: 'photo', src: `${IMAGES}/talk.webp` },
    tags: 'Payoneer · Forbes · GLP-1',
    text: 'Our work started speaking for itself. Payoneer featured us in their success stories and invited our CEO to speak at Payoneer Connect Lahore. We got featured in Forbes for our take on the future of GLP-1 telehealth.',
    title: 'The work speaks',
    spine: 'deep',
    year: '2026',
  },
  {
    cover: { kind: 'hatch' },
    tags: '50+ projects · 15+ clients',
    text: 'With 50+ projects, 15+ long term clients, and $50M+ funding raised by our clients, we are still doing what we started for.',
    title: 'Still doing what we started for',
    spine: 'bright',
    year: 'Today',
  },
];
