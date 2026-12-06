
import { Badge } from '@/components/ui';

export interface PermissionSystemBadgeProps {
  isSystem: boolean;
}

export function PermissionSystemBadge({
  isSystem,
}: PermissionSystemBadgeProps) {
  return (
    <Badge
      variant={isSystem ? 'brand' : 'outline'}
      size="sm"
    >
      {isSystem ? 'System' : 'Custom'}
    </Badge>
  );
}
