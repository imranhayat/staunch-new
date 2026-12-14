import { useState } from 'react';

import { CapabilitiesBackdrop } from './CapabilitiesBackdrop';
import { CapabilitiesCarousel } from './CapabilitiesCarousel';
import { CapabilitiesDial } from './CapabilitiesDial';
import { CAPABILITIES_TITLE_ID, CapabilitiesHeader } from './CapabilitiesHeader';

export function AiCapabilitiesSection() {
  const [active, setActive] = useState(0);

  return (
    <section
      aria-labelledby={CAPABILITIES_TITLE_ID}
      className="relative isolate overflow-hidden bg-site-bg-light pt-16 pb-12 text-site-ai-caps-navy md:pt-[66px] md:pb-[70px]"
      id="ai-capabilities"
    >
      <CapabilitiesBackdrop />
      <CapabilitiesDial active={active} />
      <CapabilitiesHeader />
      <CapabilitiesCarousel className="mt-12 md:mt-[152px]" onActiveChange={setActive} />
    </section>
  );
}
