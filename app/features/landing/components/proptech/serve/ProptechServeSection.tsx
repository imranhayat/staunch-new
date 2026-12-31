import { PROPTECH_SERVE_COPY, PROPTECH_SERVE_PANELS } from '../../../proptech-content';
import { ServeSection } from '../../industry/ServeSection';

export function ProptechServeSection() {
  return (
    <ServeSection
      description={PROPTECH_SERVE_COPY.description}
      id="proptech-serve"
      panels={PROPTECH_SERVE_PANELS}
      sharpClosed
      title={PROPTECH_SERVE_COPY.title}
    />
  );
}
