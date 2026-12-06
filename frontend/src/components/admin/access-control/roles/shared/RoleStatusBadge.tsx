import { Badge } from '@/components/ui';

import type { AdminRole } from '@/features/admin/access-control/roles/models';

export interface RoleStatusBadgeProps {
  readonly isActive: AdminRole['isActive'];
}

export function RoleStatusBadge({
  isActive,
}: RoleStatusBadgeProps) {
  return (
    <Badge
      variant={isActive ? 'success' : 'default'}
      size="sm"
    >
      {isActive ? 'Active' : 'Inactive'}
    </Badge>
  );
}