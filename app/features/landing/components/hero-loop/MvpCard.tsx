import { CHART_GRID_LINES, MVP_BARS } from '../../constants';
import { CARD_TRACKS, MVP_BAR_TRACKS } from '../../motion';
import type { LoopPlayback } from '../../types';
import { LoopMotionBox } from './LoopMotionBox';
import { LoopStat } from './LoopStat';

export function MvpCard({ playback }: { playback: LoopPlayback }) {
  return (
    <LoopMotionBox
      className="absolute inset-0 overflow-hidden rounded-2xl border border-white-a10 bg-white-a10 backdrop-blur-lg"
      playback={playback}
      tracks={CARD_TRACKS[0]}
    >
      <LoopStat className="text-warning-100" label="0 to MVP" value="60 days" />
      <div aria-hidden className="absolute top-26 left-6 flex h-24 w-48 justify-between">
        {CHART_GRID_LINES.map((line) => (
          <span className="h-full w-px bg-white-a10" key={line} />
        ))}
      </div>
      {MVP_BARS.map((bar, index) => (
        <LoopMotionBox
          aria-hidden
          className="absolute h-2 rounded-r-full bg-linear-to-r from-warning-100/0 to-warning-100"
          key={`${bar.left}-${bar.top}`}
          playback={playback}
          style={{ left: bar.left, top: bar.top, width: bar.width }}
          tracks={MVP_BAR_TRACKS[index] ?? MVP_BAR_TRACKS[0]}
        />
      ))}
    </LoopMotionBox>
  );
}
