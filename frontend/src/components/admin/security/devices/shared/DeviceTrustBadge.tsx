import { Badge } from '@/components/ui';
import { AdminDeviceTrustLevel } from '@/features/admin/security/devices';
export interface DeviceTrustBadgeProps {
  readonly trustLevel: AdminDeviceTrustLevel;
  readonly size?: 'sm' | 'md';
}

export function DeviceTrustBadge({
  trustLevel,
  size = 'sm',
}: DeviceTrustBadgeProps) {
  const isTrusted =
    trustLevel === AdminDeviceTrustLevel.TRUSTED;

  return (
    <Badge
      size={size}
      variant={isTrusted ? 'success' : 'warning'}
    >
      {isTrusted ? 'Trusted' : 'Low trust'}
    </Badge>
  );
}