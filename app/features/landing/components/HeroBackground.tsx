import { Entrance } from '@/shared/motion/reveal';

import type { HeroMedia } from '../types';
import { BackgroundVideo } from './BackgroundVideo';

export function HeroBackground({ media }: { media: HeroMedia }) {
  const hasVideo = Boolean(media.videoMp4 || media.videoWebm);

  return (
    <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden bg-black">
      <Entrance className="absolute inset-0" kind="settle">
        <div className="absolute inset-0 bg-linear-to-br from-primary/30 via-black to-black" />
        {hasVideo ? <BackgroundVideo media={media} /> : null}
        {!hasVideo && media.poster ? (
          <img alt="" className="absolute inset-0 size-full object-cover" src={media.poster} />
        ) : null}
        <div className="absolute inset-0 bg-primary-950/8" />
      </Entrance>
    </div>
  );
}
