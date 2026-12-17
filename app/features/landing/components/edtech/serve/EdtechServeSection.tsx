import { EDTECH_SERVE_COPY, EDTECH_SERVE_PANELS } from '../../../edtech-content';
import { ServeSection } from '../../industry/ServeSection';

export function EdtechServeSection() {
  return (
    <ServeSection
      description={EDTECH_SERVE_COPY.description}
      id="edtech-serve"
      labelClassName="text-heading-lg font-semibold"
      panels={EDTECH_SERVE_PANELS}
      stripClassName="basis-31.5"
      title={EDTECH_SERVE_COPY.title}
    />
  );
}
