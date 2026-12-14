export interface LogoItem {
  /** Rendered height in px at desktop, so the image reserves its space before it loads. */
  height?: number;
  name: string;
  /** Local path under `/images/landing`. Without it the name is drawn as text. */
  src?: string;
  /** Rendered width in px at desktop. */
  width?: number;
}

/** The logos one reel cell cycles through. */
export type LogoSlot = readonly LogoItem[];

export interface HeroMedia {
  poster?: string;
  videoMp4?: string;
  videoWebm?: string;
}

export type LoopPlayback = 'pause' | 'play' | 'static';
