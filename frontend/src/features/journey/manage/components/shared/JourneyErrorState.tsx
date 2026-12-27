
/**
 * -----------------------------------------------------------------------------
 * sisiMove — Journey Error State
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Present errors across Journey Management sections.
 * - Reuse the shared ErrorState primitive.
 * - Support optional retry and secondary actions.
 *
 * Architecture:
 * - Presentation only.
 * - Does not handle API errors or perform retries itself.
 * - Reuses existing UI primitives.
 * - Does not introduce external dependencies.
 *
 * -----------------------------------------------------------------------------
 */

import {
  ErrorState,
} from '@/components/ui';

import type {
  ErrorStateProps,
} from '@/components/ui';

// =============================================================================
// Types
// =============================================================================

export type JourneyErrorStateProps = ErrorStateProps;

// =============================================================================
// Component
// =============================================================================

export function JourneyErrorState({
  className,
  ...props
}: JourneyErrorStateProps) {
  return (
    <ErrorState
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
