
import { Badge } from '@/components/ui';

export interface PermissionStatusBadgeProps {
  isActive: boolean;
}

export function PermissionStatusBadge({
  isActive,
}: PermissionStatusBadgeProps) {
  return (
    <Badge
      variant={isActive ? 'success' : 'default'}
      size="sm"
    >
      {isActive ? 'Active' : 'Inactive'}
    </Badge>
  );
}
