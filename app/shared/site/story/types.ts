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

export interface StoryCopy {
  action: { close: string; open: string };
  description: string;
  id: string;
  lead: string;
  tail: string;
}
