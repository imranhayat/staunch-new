import { CUSTOM_SOFTWARE_CTA, CUSTOM_SOFTWARE_STATS } from '../../custom-software-content';
import { KeycapResults } from '../cta/KeycapResults';

export function CustomSoftwareResults() {
  return (
    <KeycapResults
      cta={CUSTOM_SOFTWARE_CTA}
      id="custom-software-results"
      stats={CUSTOM_SOFTWARE_STATS}
      titleId="custom-software-cta-title"
    />
  );
}
