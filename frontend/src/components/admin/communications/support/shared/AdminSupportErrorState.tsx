
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Error State
 * -----------------------------------------------------------------------------
 *
 * Displays an error state within the Support feature.
 *
 * Responsibilities:
 *
 * - Communicate when a Support operation or data request fails.
 * - Display a contextual error title and description.
 * - Optionally provide a retry action.
 * - Optionally provide a secondary action.
 * - Reuse the shared application ErrorState component.
 *
 * Design principles:
 *
 * - Presentational component.
 * - No API calls or data fetching.
 * - No local state.
 * - Error recovery is controlled by the consuming component.
 * - Remains reusable across Support resources.
 *
 * -------------------------------------------------------------------------- */

import {
  ErrorState,
  type ErrorStateAction,
} from '@/components/ui';

import { AlertCircle } from 'lucide-react';

// =============================================================================
// Component Props
// =============================================================================

export interface AdminSupportErrorStateProps {
  /**
   * Main error heading.
   */
  title?: string;

  /**
   * Supporting error description.
   */
  description?: string;

  /**
   * Optional retry action.
   */
  retryAction?: ErrorStateAction;

  /**
   * Optional secondary action.
   */
  secondaryAction?: ErrorStateAction;

  /**
   * Optional additional CSS classes.
   */
  className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function AdminSupportErrorState({
  title = 'Unable to load support information',
  description = 'Something went wrong while retrieving support information. Please try again.',
  retryAction,
  secondaryAction,
  className,
}: AdminSupportErrorStateProps) {
  return (
    <ErrorState
      icon={<AlertCircle className="h-6 w-6" />}
      title={title}
      description={description}
      retryAction={retryAction}
      secondaryAction={secondaryAction}
      className={className}
    />
  );
}

// =============================================================================
// Default Export
// =============================================================================

export default AdminSupportErrorState;
