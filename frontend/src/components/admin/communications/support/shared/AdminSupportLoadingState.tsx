
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Loading State
 * -----------------------------------------------------------------------------
 *
 * Displays loading feedback within the Support feature.
 *
 * Responsibilities:
 *
 * - Provide skeleton placeholders for loading Support content.
 * - Provide a spinner for compact loading presentations.
 * - Support configurable placeholder dimensions.
 * - Reuse the shared Skeleton and Spinner primitives.
 *
 * Design principles:
 *
 * - Presentational component.
 * - No API calls or data fetching.
 * - No local state.
 * - Supports different Support loading contexts.
 * - Avoids introducing duplicate loading primitives.
 *
 * -------------------------------------------------------------------------- */

import {
  Skeleton,
  Spinner,
} from '@/components/ui';

// =============================================================================
// Types
// =============================================================================

export type AdminSupportLoadingVariant =
  | 'skeleton'
  | 'spinner';

// =============================================================================
// Component Props
// =============================================================================

export interface AdminSupportLoadingStateProps {
  /**
   * Loading presentation.
   *
   * skeleton:
   * Displays content placeholders.
   *
   * spinner:
   * Displays a centered loading spinner.
   */
  variant?: AdminSupportLoadingVariant;

  /**
   * Accessible loading description.
   */
  label?: string;

  /**
   * Number of skeleton rows to display.
   */
  rows?: number;

  /**
   * Optional additional CSS classes.
   */
  className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function AdminSupportLoadingState({
  variant = 'skeleton',
  label = 'Loading support information',
  rows = 3,
  className,
}: AdminSupportLoadingStateProps) {
  // ---------------------------------------------------------------------------
  // Spinner Presentation
  // ---------------------------------------------------------------------------

  if (variant === 'spinner') {
    return (
      <div
        role="status"
        aria-label={label}
        className={[
          'flex',
          'min-h-32',
          'w-full',
          'items-center',
          'justify-center',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
      >
        <Spinner
          size="lg"
          label={label}
        />
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // Skeleton Presentation
  // ---------------------------------------------------------------------------

  return (
    <div
      role="status"
      aria-label={label}
      aria-busy="true"
      className={[
        'w-full',
        'space-y-4',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {/* Loading Heading */}

      <div className="space-y-2">
        <Skeleton className="h-5 w-48" />
        <Skeleton className="h-4 w-72 max-w-full" />
      </div>

      {/* Loading Content */}

      <div className="space-y-3">
        {Array.from(
          { length: Math.max(0, rows) },
          (_, index) => (
            <div
              key={index}
              className="flex items-center gap-3"
            >
              <Skeleton
                radius="full"
                className="h-10 w-10 shrink-0"
              />

              <div className="min-w-0 flex-1 space-y-2">
                <Skeleton className="h-4 w-2/5" />
                <Skeleton className="h-3 w-3/4" />
              </div>

              <Skeleton className="h-8 w-20 shrink-0" />
            </div>
          ),
        )}
      </div>
    </div>
  );
}

// =============================================================================
// Default Export
// =============================================================================

export default AdminSupportLoadingState;
