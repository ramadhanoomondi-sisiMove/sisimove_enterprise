import { Badge } from '@/components/ui';

export interface RoleSystemBadgeProps {
  readonly isSystem: boolean;
}

export function RoleSystemBadge({
  isSystem,
}: RoleSystemBadgeProps) {
  if (!isSystem) {
    return null;
  }

  return (
    <Badge variant="brand" size="sm">
      System
    </Badge>
  );
}