
import { Badge } from '@/components/ui';

export interface PermissionAssignmentBadgeProps {
  canBeAssigned: boolean;
}

export function PermissionAssignmentBadge({
  canBeAssigned,
}: PermissionAssignmentBadgeProps) {
  return (
    <Badge
      variant={canBeAssigned ? 'success' : 'warning'}
      size="sm"
    >
      {canBeAssigned ? 'Assignable' : 'Not assignable'}
    </Badge>
  );
}
