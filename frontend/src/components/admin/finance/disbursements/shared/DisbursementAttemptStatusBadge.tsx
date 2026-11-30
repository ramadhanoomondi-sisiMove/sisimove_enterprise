
/**
 * -----------------------------------------------------------------------------
 * sisiMove Admin — Disbursement Attempt Status Badge
 * -----------------------------------------------------------------------------
 *
 * Presents the lifecycle status of an aggregate-owned disbursement attempt.
 *
 * Attempt status values come exclusively from the disbursement models.
 * -----------------------------------------------------------------------------
 */

import { Badge } from '@/components/ui';

import type { BadgeVariant } from '@/components/ui';

import type { AdminDisbursementAttemptStatus } from '@/features/admin/finance/disbursements';

// =============================================================================
// Status Presentation
// =============================================================================

const statusPresentation: Record<
  AdminDisbursementAttemptStatus,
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
  SUCCEEDED: {
    label: 'Succeeded',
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

export interface DisbursementAttemptStatusBadgeProps {
  readonly status: AdminDisbursementAttemptStatus;
}

export function DisbursementAttemptStatusBadge({
  status,
}: DisbursementAttemptStatusBadgeProps) {
  const presentation = statusPresentation[status];

  return (
    <Badge variant={presentation.variant}>
      {presentation.label}
    </Badge>
  );
}
