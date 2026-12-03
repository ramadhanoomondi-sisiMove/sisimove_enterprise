
// -----------------------------------------------------------------------------
// sisiMove Admin — Authentication Error State
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Present Authentication loading and request errors.
// - Reuse the shared design-system ErrorState.
// - Provide an optional retry action.
// - Avoid exposing raw backend error details.
//
// -----------------------------------------------------------------------------

import {
  ErrorState,
} from '@/components/ui';

// =============================================================================
// Types
// =============================================================================

export interface AuthenticationErrorStateProps {
  readonly title?: string;
  readonly description?: string;
  readonly onRetry?: () => void;
  readonly retryLabel?: string;
  readonly className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function AuthenticationErrorState({
  title = 'Unable to load Authentication',
  description = 'We could not retrieve the Authentication information. Please try again.',
  onRetry,
  retryLabel = 'Try again',
  className,
}: AuthenticationErrorStateProps) {
  return (
    <ErrorState
      title={title}
      description={description}
      className={className}
      retryAction={
        onRetry
          ? {
              label: retryLabel,
              onClick: onRetry,
            }
          : undefined
      }
    />
  );
}
