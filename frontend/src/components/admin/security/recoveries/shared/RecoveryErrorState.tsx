
// =============================================================================
// sisiMove Admin — Recovery Error State
// =============================================================================
//
// Error-state presentation for Recovery screens.
//
// API error handling and retry behavior remain with the owning page or hook.
//
// =============================================================================

import { ErrorState } from '@/components/ui';

// =============================================================================
// Props
// =============================================================================

export interface RecoveryErrorStateProps {
  readonly title?: string;
  readonly description?: string;
  readonly error?: unknown;
  readonly onRetry?: () => void;
  readonly isRetrying?: boolean;
}

// =============================================================================
// Helpers
// =============================================================================

function getErrorMessage(
  error: unknown,
): string | undefined {
  if (error instanceof Error) {
    return error.message;
  }

  if (
    typeof error === 'object' &&
    error !== null &&
    'message' in error &&
    typeof error.message === 'string'
  ) {
    return error.message;
  }

  return undefined;
}

// =============================================================================
// Component
// =============================================================================

export function RecoveryErrorState({
  title = 'Unable to load recoveries',
  description,
  error,
  onRetry,
  isRetrying = false,
}: RecoveryErrorStateProps) {
  const errorMessage = getErrorMessage(error);

  return (
    <ErrorState
      title={title}
      description={
        description ??
        errorMessage ??
        'We could not retrieve the recovery information. Please try again.'
      }
      retryAction={
        onRetry
          ? {
              label: isRetrying ? 'Retrying...' : 'Try again',
              variant: 'primary',
              onClick: onRetry,
              disabled: isRetrying,
            }
          : undefined
      }
    />
  );
}
