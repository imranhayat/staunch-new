import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { Divider } from '@/shared/ui/divider';

export function DividerSection() {
  return (
    <ComponentSection
      description="A 1px line, border-subtle by default. data-tone default is border-default. The labelled form puts a line either side of the text."
      id="divider"
      title="Divider"
    >
      <Example title="Horizontal">
        <DsCase id="Divider-default">
          <div className="w-60">
            <Divider className="py-0" />
          </div>
        </DsCase>
        <DsCase id="Divider-default-tone">
          <div className="w-60">
            <Divider className="py-0" tone="default" />
          </div>
        </DsCase>
      </Example>

      <Example title="Vertical" description="Stretches to the height of the row.">
        <DsCase id="Divider-vertical">
          <div className="flex h-12 items-stretch gap-4">
            <span>Blog</span>
            <Divider className="px-0" orientation="vertical" />
            <span>Docs</span>
          </div>
        </DsCase>
        <DsCase id="Divider-vertical-default-tone">
          <div className="flex h-12 items-stretch gap-4">
            <span>Blog</span>
            <Divider className="px-0" orientation="vertical" tone="default" />
            <span>Docs</span>
          </div>
        </DsCase>
      </Example>

      <Example title="Labelled">
        <DsCase id="Divider-label">
          <div className="w-80">
            <Divider>or continue with</Divider>
          </div>
        </DsCase>
      </Example>
    </ComponentSection>
  );
}
