
/**
 * -----------------------------------------------------------------------------
 * sisiMove Admin — Disbursement Error State
 * -----------------------------------------------------------------------------
 *
 * Presents a recoverable disbursement loading or retrieval error.
 *
 * Retry execution belongs to the parent query owner.
 * -----------------------------------------------------------------------------
 */

import { ErrorState } from '@/components/ui';

// =============================================================================
// Component
// =============================================================================

export interface DisbursementErrorStateProps {
  readonly onRetry: () => void;
  readonly isRetrying?: boolean;
  readonly description?: string;
}

export function DisbursementErrorState({
  onRetry,
  isRetrying = false,
  description = 'We could not retrieve financial disbursements. Please try again.',
}: DisbursementErrorStateProps) {
  return (
    <ErrorState
      title="Unable to load disbursements"
      description={description}
      retryAction={{
        label: isRetrying ? 'Retrying...' : 'Try again',
        onClick: onRetry,
        disabled: isRetrying,
      }}
    />
  );
}
