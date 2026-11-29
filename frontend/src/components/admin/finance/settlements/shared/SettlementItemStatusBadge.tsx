
import {
  Badge,
  type BadgeVariant,
} from '@/components/ui';

import type {
  AdminSettlementItemStatus,
} from '@/features/admin/finance/settlements';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Item Status Badge
// -----------------------------------------------------------------------------

const statusVariants: Record<
  AdminSettlementItemStatus,
  BadgeVariant
> = {
  PENDING: 'warning',
  ALLOCATED: 'brand',
  SETTLED: 'success',
  CANCELLED: 'default',
};

const statusLabels: Record<
  AdminSettlementItemStatus,
  string
> = {
  PENDING: 'Pending',
  ALLOCATED: 'Allocated',
  SETTLED: 'Settled',
  CANCELLED: 'Cancelled',
};

export interface SettlementItemStatusBadgeProps {
  readonly status: AdminSettlementItemStatus;
  readonly size?: 'sm' | 'md';
}

export function SettlementItemStatusBadge({
  status,
  size = 'sm',
}: SettlementItemStatusBadgeProps) {
  return (
    <Badge
      variant={statusVariants[status]}
      size={size}
    >
      {statusLabels[status]}
    </Badge>
  );
}
