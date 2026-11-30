
/**
 * -----------------------------------------------------------------------------
 * sisiMove Admin — Disbursement Destination Type Badge
 * -----------------------------------------------------------------------------
 *
 * Presents the type of the immutable destination snapshot.
 *
 * This component does not resolve or access saved destinations.
 * -----------------------------------------------------------------------------
 */

import { Badge } from '@/components/ui';

import type { BadgeVariant } from '@/components/ui';

import type { AdminDisbursementDestinationType } from '@/features/admin/finance/disbursements';

// =============================================================================
// Destination Type Presentation
// =============================================================================

const destinationPresentation: Record<
  AdminDisbursementDestinationType,
  { label: string; variant: BadgeVariant }
> = {
  MOBILE_MONEY: {
    label: 'Mobile money',
    variant: 'brand',
  },
  BANK_ACCOUNT: {
    label: 'Bank account',
    variant: 'default',
  },
  OTHER: {
    label: 'Other',
    variant: 'outline',
  },
};

// =============================================================================
// Component
// =============================================================================

export interface DisbursementDestinationTypeBadgeProps {
  readonly type: AdminDisbursementDestinationType;
}

export function DisbursementDestinationTypeBadge({
  type,
}: DisbursementDestinationTypeBadgeProps) {
  const presentation = destinationPresentation[type];

  return (
    <Badge variant={presentation.variant}>
      {presentation.label}
    </Badge>
  );
}
