import { PATIENT_BARS } from '../../constants';
import { CARD_TRACKS, PATIENT_BAR_HEIGHTS, PATIENT_BAR_TRACKS } from '../../motion';
import type { LoopPlayback } from '../../types';
import { LoopMotionBox } from './LoopMotionBox';
import { LoopStat } from './LoopStat';

export function PatientsCard({ playback }: { playback: LoopPlayback }) {
  return (
    <LoopMotionBox
      className="absolute inset-0 overflow-hidden rounded-2xl border border-white-a10 bg-white-a10 backdrop-blur-lg"
      playback={playback}
      staticOpacity={0}
      tracks={CARD_TRACKS[2]}
    >
      <LoopStat className="text-info-150" label="Active Patients" value="30,000" />
      <div aria-hidden className="absolute top-22 left-6 h-28 w-48">
        {PATIENT_BARS.map((bar, index) => (
          <LoopMotionBox
            className="absolute w-2 rounded-t-full bg-linear-to-b from-info-150 to-info-150/0"
            key={bar.left}
            playback={playback}
            staticOpacity={0}
            style={{ height: PATIENT_BAR_HEIGHTS[index], left: bar.left, top: bar.top }}
            tracks={PATIENT_BAR_TRACKS[index] ?? PATIENT_BAR_TRACKS[0]}
          />
        ))}
      </div>
    </LoopMotionBox>
  );
}
