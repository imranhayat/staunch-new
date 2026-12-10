import { PATIENT_BARS } from '../../constants';
import { CARD_TRACKS, PATIENT_BAR_HEIGHTS, PATIENT_BAR_TRACKS } from '../../motion';
import type { LoopPlayback } from '../../types';
import { LoopMotionBox } from './LoopMotionBox';
import { LoopStat } from './LoopStat';

export function PatientsCard({ playback }: { playback: LoopPlayback }) {
  return (
    <LoopMotionBox
      className="absolute inset-0 overflow-hidden rounded-2xl border border-site-glass-stroke bg-site-glass-10 backdrop-blur-site-md"
      playback={playback}
      staticOpacity={0}
      tracks={CARD_TRACKS[2]}
    >
      <LoopStat className="text-site-accent-teal" label="Active Patients" value="30,000" />
      <div aria-hidden className="absolute top-[87px] left-6 h-[113px] w-[192px]">
        {PATIENT_BARS.map((bar, index) => (
          <LoopMotionBox
            className="absolute w-2 rounded-t-full bg-linear-to-b from-site-accent-teal to-site-accent-teal/0"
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
