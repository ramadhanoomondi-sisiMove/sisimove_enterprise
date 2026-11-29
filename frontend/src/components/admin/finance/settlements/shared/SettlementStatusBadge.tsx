
import {
  Badge,
  type BadgeVariant,
} from '@/components/ui';

import type {
  AdminSettlementStatus,
} from '@/features/admin/finance/settlements';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Status Badge
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Present settlement lifecycle status.
// - Map domain statuses to shared Badge variants.
// - Keep lifecycle presentation consistent.
//
// Non-responsibilities:
// - No lifecycle calculations.
// - No status transitions.
// - No duplicated badge styling.
// -----------------------------------------------------------------------------

const statusVariants: Record<
  AdminSettlementStatus,
  BadgeVariant
> = {
  PENDING: 'warning',
  PROCESSING: 'brand',
  COMPLETED: 'success',
  FAILED: 'danger',
  CANCELLED: 'default',
};

const statusLabels: Record<
  AdminSettlementStatus,
  string
> = {
  PENDING: 'Pending',
  PROCESSING: 'Processing',
  COMPLETED: 'Completed',
  FAILED: 'Failed',
  CANCELLED: 'Cancelled',
};

export interface SettlementStatusBadgeProps {
  readonly status: AdminSettlementStatus;
  readonly size?: 'sm' | 'md';
}

export function SettlementStatusBadge({
  status,
  size = 'sm',
}: SettlementStatusBadgeProps) {
  return (
    <Badge
      variant={statusVariants[status]}
      size={size}
    >
      {statusLabels[status]}
    </Badge>
  );
}
