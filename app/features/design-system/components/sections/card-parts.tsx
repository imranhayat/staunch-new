import { Badge } from '@/shared/ui/badge';
import { Button } from '@/shared/ui/button';
import {
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardHeaderText,
  CardTitle,
} from '@/shared/ui/card';

export function PlanningHeader({ badge = true }: { badge?: boolean }) {
  return (
    <CardHeader>
      <CardHeaderText>
        <CardTitle>Quarterly planning</CardTitle>
        <CardDescription>12 tasks, 3 owners</CardDescription>
      </CardHeaderText>
      {badge ? (
        <CardAction>
          <Badge tone="success">Active</Badge>
        </CardAction>
      ) : null}
    </CardHeader>
  );
}

export function PlanningBody() {
  return <CardContent>Review milestones before the sprint starts.</CardContent>;
}

export function PlanningFooter() {
  return (
    <CardFooter>
      <Button size="sm" variant="ghost">
        Dismiss
      </Button>
      <Button size="sm" variant="secondary">
        Open
      </Button>
    </CardFooter>
  );
}
