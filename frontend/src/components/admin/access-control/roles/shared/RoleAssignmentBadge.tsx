import { Badge } from '@/components/ui';

export interface RoleAssignmentBadgeProps {
  readonly canBeAssigned: boolean;
}

export function RoleAssignmentBadge({
  canBeAssigned,
}: RoleAssignmentBadgeProps) {
  return (
    <Badge
      variant={canBeAssigned ? 'success' : 'default'}
      size="sm"
    >
      {canBeAssigned ? 'Assignable' : 'Not assignable'}
    </Badge>
  );
}