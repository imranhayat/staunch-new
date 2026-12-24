import { VideoLoop } from '@/shared/motion/media';

import type { HeroMedia } from '../types';

interface BackgroundVideoProps {
  className?: string;
  media: HeroMedia;
  /** Use `none` below the fold so the file is only fetched when the video scrolls into view. */
  preload?: 'metadata' | 'none';
}

/** A hero media entry played as a muted looping video: WebM first, MP4 as the fallback. */
export function BackgroundVideo({ className, media, preload }: BackgroundVideoProps) {
  const sources = [
    ...(media.videoWebm ? [{ src: media.videoWebm, type: 'video/webm' }] : []),
    ...(media.videoMp4 ? [{ src: media.videoMp4, type: 'video/mp4' }] : []),
  ];

  return <VideoLoop className={className} poster={media.poster} preload={preload} src={sources} />;
}
