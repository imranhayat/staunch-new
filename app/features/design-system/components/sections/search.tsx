import { DsCase } from '@/features/design-system/components/DsCase';
import { ComponentSection, Example } from '@/features/design-system/components/Showcase';
import { SearchIcon } from '@/shared/ui/icons';
import { Input, InputClear } from '@/shared/ui/input';
import { Search } from '@/shared/ui/search';

function Stage({ children, id }: { children: React.ReactNode; id: string }) {
  return (
    <DsCase id={id}>
      <div className="w-80">{children}</div>
    </DsCase>
  );
}

export function SearchSection() {
  return (
    <ComponentSection
      id="search"
      title="Search"
      description="Debounced, URL-synced search field: an input with a search icon and, once it holds text, the round clear button."
    >
      <Example title="Default" contentClassName="items-start">
        <Stage id="Field-search-sm">
          <Search aria-label="Search members" placeholder="Search members" size="sm" />
        </Stage>
        <Stage id="Field-search-md">
          <Search aria-label="Search members" placeholder="Search members" size="md" />
        </Stage>
      </Example>

      <Example
        title="With text"
        description="The clear button is the last child of the field."
        contentClassName="items-start"
      >
        <Stage id="Field-search-clear">
          <Input
            aria-label="Search members"
            defaultValue="Aarav"
            leftIcon={<SearchIcon />}
            rightIcon={<InputClear />}
            size="md"
            type="search"
          />
        </Stage>
        <Stage id="Field-search-clear-sm">
          <Input
            aria-label="Search members"
            defaultValue="Aarav"
            leftIcon={<SearchIcon />}
            rightIcon={<InputClear />}
            size="sm"
            type="search"
          />
        </Stage>
      </Example>
    </ComponentSection>
  );
}
