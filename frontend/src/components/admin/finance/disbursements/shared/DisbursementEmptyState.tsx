
/**
 * -----------------------------------------------------------------------------
 * sisiMove Admin — Disbursement Empty State
 * -----------------------------------------------------------------------------
 *
 * Presents an empty disbursement directory.
 *
 * Filter state and filter-reset behavior belong to the parent.
 * -----------------------------------------------------------------------------
 */

import { EmptyState } from '@/components/ui';

// =============================================================================
// Component
// =============================================================================

export interface DisbursementEmptyStateProps {
  readonly hasFilters?: boolean;
  readonly onClearFilters?: () => void;
}

export function DisbursementEmptyState({
  hasFilters = false,
  onClearFilters,
}: DisbursementEmptyStateProps) {
  const canClearFilters =
    hasFilters && onClearFilters !== undefined;

  return (
    <EmptyState
      title="No disbursements found"
      description={
        hasFilters
          ? 'No financial disbursements match the current filters.'
          : 'Financial disbursements will appear here when they are created.'
      }
      secondaryAction={
        canClearFilters
          ? {
              label: 'Clear filters',
              variant: 'outline',
              onClick: onClearFilters,
            }
          : undefined
      }
    />
  );
}
