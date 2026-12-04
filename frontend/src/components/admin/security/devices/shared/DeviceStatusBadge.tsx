import { Badge } from '@/components/ui';
import { AdminDeviceStatus } from '@/features/admin/security/devices';

export interface DeviceStatusBadgeProps {
  readonly status: AdminDeviceStatus;
  readonly size?: 'sm' | 'md';
}

export function DeviceStatusBadge({
  status,
  size = 'sm',
}: DeviceStatusBadgeProps) {
  const isActive = status === AdminDeviceStatus.ACTIVE;

  return (
    <Badge
      size={size}
      variant={isActive ? 'success' : 'danger'}
    >
      {isActive ? 'Active' : 'Revoked'}
    </Badge>
  );
}