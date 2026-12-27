
/**
 * -----------------------------------------------------------------------------
 * sisiMove — Journey Loading State
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Communicate loading states across Journey Management sections.
 * - Reuse the shared Spinner primitive.
 * - Support customizable loading messages.
 * - Provide accessible loading feedback.
 *
 * Architecture:
 * - Presentation only.
 * - Does not manage loading state or data fetching.
 * - Reuses existing UI primitives.
 * - Does not introduce external dependencies.
 *
 * -----------------------------------------------------------------------------
 */

import type {
  HTMLAttributes,
} from 'react';

import {
  Spinner,
} from '@/components/ui';

// =============================================================================
// Types
// =============================================================================

export interface JourneyLoadingStateProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /**
   * Message displayed alongside the spinner.
   */
  readonly message?: string;
}

// =============================================================================
// Component
// =============================================================================

export function JourneyLoadingState({
  message = 'Loading journeys...',
  className,
  ...props
}: JourneyLoadingStateProps) {
  return (
    <div
      {...props}
      aria-busy="true"
      className={[
        'flex w-full items-center justify-center gap-3',
        'py-8',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <Spinner
        size="md"
        label={message}
      />

      <span
        aria-hidden="true"
        className="text-sm text-[var(--foreground-secondary)]"
      >
        {message}
      </span>
    </div>
  );
}
