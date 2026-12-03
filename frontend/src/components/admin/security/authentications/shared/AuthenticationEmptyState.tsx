
// -----------------------------------------------------------------------------
// sisiMove Admin — Authentication Empty State
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Present empty Authentication collections.
// - Reuse the shared design-system EmptyState.
// - Support an optional contextual action.
//
// -----------------------------------------------------------------------------

import {
  EmptyState,
} from '@/components/ui';

// =============================================================================
// Types
// =============================================================================

export interface AuthenticationEmptyStateProps {
  readonly title?: string;
  readonly description?: string;
  readonly actionLabel?: string;
  readonly onAction?: () => void;
  readonly className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function AuthenticationEmptyState({
  title = 'No Authentications found',
  description = 'There are no Authentication records available to display.',
  actionLabel,
  onAction,
  className,
}: AuthenticationEmptyStateProps) {
  return (
    <EmptyState
      title={title}
      description={description}
      className={className}
      primaryAction={
        actionLabel && onAction
          ? {
              label: actionLabel,
              onClick: onAction,
              variant: 'outline',
            }
          : undefined
      }
    />
  );
}
