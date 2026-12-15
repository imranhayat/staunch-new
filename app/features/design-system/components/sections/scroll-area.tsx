import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { ScrollArea } from '@/shared/ui/scroll-area';

export function ScrollAreaSection() {
  return (
    <ComponentSection
      description="Radix scroll area with branded scrollbar thumb."
      id="scroll-area"
      title="Scroll Area"
    >
      <Example contentClassName="block" title="Vertical">
        <ScrollArea className="h-40 w-full max-w-70 rounded-sm border border-subtle p-3">
          <div className="space-y-2 pr-2 text-body-base text-fg-secondary">
            {Array.from({ length: 16 }, (_, i) => (
              <p key={i}>Scrollable row {i + 1}</p>
            ))}
          </div>
        </ScrollArea>
      </Example>
    </ComponentSection>
  );
}
