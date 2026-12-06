
// =============================================================================
// sisiMove Admin — Recovery Status Badge
// =============================================================================
//
// Displays the backend lifecycle status of a Recovery.
//
// =============================================================================

import { Badge } from '@/components/ui';

import type {
  AdminRecoveryStatus,
} from '@/features/admin/security/recoveries/models';

// =============================================================================
// Props
// =============================================================================

export interface RecoveryStatusBadgeProps {
  readonly status: AdminRecoveryStatus;
  readonly size?: 'sm' | 'md';
}

// =============================================================================
// Presentation
// =============================================================================

const STATUS_PRESENTATION: Record<
  AdminRecoveryStatus,
  {
    label: string;
    variant: 'default' | 'success' | 'warning' | 'danger';
  }
> = {
  PENDING: {
    label: 'Pending',
    variant: 'warning',
  },

  COMPLETED: {
    label: 'Completed',
    variant: 'success',
  },

  CANCELLED: {
    label: 'Cancelled',
    variant: 'default',
  },

  EXPIRED: {
    label: 'Expired',
    variant: 'danger',
  },
};

// =============================================================================
// Component
// =============================================================================

export function RecoveryStatusBadge({
  status,
  size = 'sm',
}: RecoveryStatusBadgeProps) {
  const presentation = STATUS_PRESENTATION[status];

  return (
    <Badge
      size={size}
      variant={presentation?.variant ?? 'default'}
    >
      {presentation?.label ?? status}
    </Badge>
  );
}
