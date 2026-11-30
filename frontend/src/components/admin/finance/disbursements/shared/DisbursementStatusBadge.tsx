
/**
 * -----------------------------------------------------------------------------
 * sisiMove Admin — Disbursement Status Badge
 * -----------------------------------------------------------------------------
 *
 * Presents the backend disbursement lifecycle status.
 *
 * Status values come exclusively from the disbursement model.
 * -----------------------------------------------------------------------------
 */

import { Badge } from '@/components/ui';

import type { BadgeVariant } from '@/components/ui';

import type { AdminDisbursementStatus } from '@/features/admin/finance/disbursements';

// =============================================================================
// Status Presentation
// =============================================================================

const statusPresentation: Record<
  AdminDisbursementStatus,
  { label: string; variant: BadgeVariant }
> = {
  PENDING: {
    label: 'Pending',
    variant: 'warning',
  },
  PROCESSING: {
    label: 'Processing',
    variant: 'brand',
  },
  COMPLETED: {
    label: 'Completed',
    variant: 'success',
  },
  FAILED: {
    label: 'Failed',
    variant: 'danger',
  },
  CANCELLED: {
    label: 'Cancelled',
    variant: 'default',
  },
};

// =============================================================================
// Component
// =============================================================================

export interface DisbursementStatusBadgeProps {
  readonly status: AdminDisbursementStatus;
}

export function DisbursementStatusBadge({
  status,
}: DisbursementStatusBadgeProps) {
  const presentation = statusPresentation[status];

  return (
    <Badge variant={presentation.variant}>
      {presentation.label}
    </Badge>
  );
}
