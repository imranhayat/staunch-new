import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { Tag, TAG_TONES, TagList } from '@/shared/ui/tag';

export function TagSection() {
  return (
    <ComponentSection
      description="Status tags are the soft workflow pills; the pixel-checked specimens are in the Badge section. Descriptor tags are small grey pills for specialties and services (see Card)."
      id="tag"
      title="Tag"
    >
      <Example
        title="Status"
        description="Tones neutral, success, warning, danger, info and brand. Default size sm (20 high) with a dot; size lg is 24 high; showDot={false} drops the dot."
      >
        {TAG_TONES.map((tone) => (
          <Tag key={tone} tone={tone}>
            {tone}
          </Tag>
        ))}
      </Example>

      <Example title="Descriptor" description="Grey pill in a wrapping row. Not interactive.">
        <TagList>
          <Tag kind="descriptor">Chiropractic</Tag>
          <Tag kind="descriptor">Spine surgery</Tag>
          <Tag kind="descriptor">Physical therapy</Tag>
        </TagList>
      </Example>

      <Example
        title="Legacy props"
        description="variant (default, error, custom), size (sm, lg) and showDot work as before."
      >
        <Tag showDot variant="success">
          Dot
        </Tag>
        <Tag size="lg" variant="error">
          error
        </Tag>
        <Tag variant="custom">custom</Tag>
      </Example>
    </ComponentSection>
  );
}
