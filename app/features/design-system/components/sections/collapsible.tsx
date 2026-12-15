import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { Button } from '@/shared/ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/shared/ui/collapsible';

export function CollapsibleSection() {
  return (
    <ComponentSection
      description="Show and hide content with a trigger."
      id="collapsible"
      title="Collapsible"
    >
      <Example contentClassName="block w-full max-w-90" title="Basic">
        <Collapsible className="space-y-2">
          <CollapsibleTrigger asChild>
            <Button variant="outline">Toggle details</Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="rounded-sm border border-subtle p-3 text-body-base text-fg-secondary">
            Hidden content revealed when open.
          </CollapsibleContent>
        </Collapsible>
      </Example>
    </ComponentSection>
  );
}
