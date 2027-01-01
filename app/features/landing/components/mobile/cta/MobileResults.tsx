import { MOBILE_CTA, MOBILE_STATS } from '../../../mobile-content';
import { KeycapResults } from '../../cta/KeycapResults';

export function MobileResults() {
  return (
    <KeycapResults
      cta={MOBILE_CTA}
      id="mobile-results"
      stats={MOBILE_STATS}
      titleId="mobile-cta-title"
    />
  );
}
