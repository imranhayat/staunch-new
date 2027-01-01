import { WEB_APP_CTA, WEB_APP_STATS } from '../../../webapp-content';
import { KeycapResults } from '../../cta/KeycapResults';

export function WebAppResults() {
  return (
    <KeycapResults
      cta={WEB_APP_CTA}
      id="web-app-results"
      stats={WEB_APP_STATS}
      titleId="web-app-cta-title"
    />
  );
}
