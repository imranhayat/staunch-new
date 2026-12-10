import { Button } from '@/shared/ui/button';
import { ChevronDownIcon } from '@/shared/ui/icons';

type TanStackExpandIconProps = {
  expanded: boolean;
  onToggle: () => void;
};

export function TanStackExpandIcon({ expanded, onToggle }: TanStackExpandIconProps) {
  return (
    <Button
      aria-expanded={expanded}
      aria-label={expanded ? 'Collapse row' : 'Expand row'}
      onClick={(event) => {
        event.stopPropagation();
        onToggle();
      }}
      size="icon-sm"
      type="button"
      variant="ghost"
    >
      <ChevronDownIcon
        className={`shrink-0 text-fg-secondary transition-transform duration-slow ease-standard ${
          expanded ? 'rotate-180' : 'rotate-0'
        }`}
      />
    </Button>
  );
}
