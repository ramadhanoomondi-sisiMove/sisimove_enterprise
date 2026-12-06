
// =============================================================================
// sisiMove Admin — Recovery Empty State
// =============================================================================
//
// Empty-state presentation for the Recovery directory.
//
// Supports:
// - No Recovery records.
// - No records matching the active filters.
//
// =============================================================================

import { EmptyState } from '@/components/ui';

// =============================================================================
// Props
// =============================================================================

export interface RecoveryEmptyStateProps {
  readonly hasActiveFilters?: boolean;
  readonly onClearFilters?: () => void;
  readonly onCreateRecovery?: () => void;
}

// =============================================================================
// Component
// =============================================================================

export function RecoveryEmptyState({
  hasActiveFilters = false,
  onClearFilters,
  onCreateRecovery,
}: RecoveryEmptyStateProps) {
  if (hasActiveFilters) {
    return (
      <EmptyState
        title="No matching recoveries"
        description="No recovery records match your current search and filters. Try adjusting your criteria."
        primaryAction={
          onClearFilters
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

  return (
    <EmptyState
      title="No recovery records"
      description="There are currently no recovery records available in this directory."
      primaryAction={
        onCreateRecovery
          ? {
              label: 'Create recovery',
              variant: 'primary',
              onClick: onCreateRecovery,
            }
          : undefined
      }
    />
  );
}
