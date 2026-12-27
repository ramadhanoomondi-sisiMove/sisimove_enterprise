
/**
 * -----------------------------------------------------------------------------
 * sisiMove — Journey Empty State
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Present empty states across Journey Management sections.
 * - Reuse the shared EmptyState primitive.
 * - Support optional primary and secondary actions.
 *
 * Architecture:
 * - Presentation only.
 * - Does not contain Journey business logic.
 * - Reuses existing UI primitives.
 * - Does not introduce external dependencies.
 *
 * -----------------------------------------------------------------------------
 */

import {
  EmptyState,
} from '@/components/ui';

import type {
  EmptyStateProps,
} from '@/components/ui';

// =============================================================================
// Types
// =============================================================================

export type JourneyEmptyStateProps = EmptyStateProps;

// =============================================================================
// Component
// =============================================================================

export function JourneyEmptyState({
  className,
  ...props
}: JourneyEmptyStateProps) {
  return (
    <EmptyState
      {...props}
      className={[
        'w-full',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    />
  );
}
