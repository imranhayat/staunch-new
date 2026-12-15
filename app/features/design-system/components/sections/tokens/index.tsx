import { GradientSection, ShadowSection } from './EffectSections';
import { BlurSection, RadiusSection } from './RadiusBlurSections';
import { SpacingSection, TimingSection } from './SpacingSection';
import { TypeScaleSection } from './TypeScaleSection';

export function TokenSections() {
  return (
    <>
      <TypeScaleSection />
      <RadiusSection />
      <ShadowSection />
      <BlurSection />
      <SpacingSection />
      <GradientSection />
      <TimingSection />
    </>
  );
}
