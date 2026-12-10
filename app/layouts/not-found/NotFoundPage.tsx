import { Link } from 'react-router';

import { Button } from '@/shared/ui/button';
import { EmptyState } from '@/shared/ui/empty-state';
import { SearchIcon } from '@/shared/ui/icons';

const NOT_FOUND_COPY = "The page you're looking for doesn't exist or may have moved.";

export function NotFoundPage() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-bg-canvas p-4">
      <EmptyState icon={<SearchIcon />} subheading={NOT_FOUND_COPY} title="Page not found">
        <Button asChild>
          <Link to="/">Back to home</Link>
        </Button>
      </EmptyState>
    </div>
  );
}
