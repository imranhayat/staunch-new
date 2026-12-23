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
      className="relative isolate overflow-hidden bg-white pt-16 pb-12 text-neutral-1700 dark:bg-neutral-2200 dark:text-white md:pt-17 md:pb-18"
      id="ai-capabilities"
    >
      <CapabilitiesBackdrop />
      <CapabilitiesDial active={active} />
      <CapabilitiesHeader />
      <CapabilitiesCarousel className="mt-12 md:mt-56" onActiveChange={setActive} />
    </section>
  );
}
