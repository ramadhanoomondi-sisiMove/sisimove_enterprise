
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Empty State
 * -----------------------------------------------------------------------------
 *
 * Displays an empty state within the Support feature.
 *
 * Responsibilities:
 *
 * - Communicate when a Support resource has no records.
 * - Display a contextual title and description.
 * - Optionally provide primary and secondary actions.
 * - Reuse the shared application EmptyState component.
 *
 * Design principles:
 *
 * - Presentational component.
 * - No API calls or data fetching.
 * - No local state.
 * - Supports different Support resources through configurable props.
 *
 * -------------------------------------------------------------------------- */

import {
  EmptyState,
  type EmptyStateAction,
} from '@/components/ui';

import { Inbox } from 'lucide-react';

// =============================================================================
// Component Props
// =============================================================================

export interface AdminSupportEmptyStateProps {
  /**
   * Heading displayed in the empty state.
   */
  title?: string;

  /**
   * Supporting explanation displayed below the heading.
   */
  description?: string;

  /**
   * Optional primary action.
   */
  primaryAction?: EmptyStateAction;

  /**
   * Optional secondary action.
   */
  secondaryAction?: EmptyStateAction;

  /**
   * Optional additional CSS classes.
   */
  className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function AdminSupportEmptyState({
  title = 'No support records found',
  description = 'There are currently no records to display here.',
  primaryAction,
  secondaryAction,
  className,
}: AdminSupportEmptyStateProps) {
  return (
    <EmptyState
      icon={<Inbox className="h-6 w-6" />}
      title={title}
      description={description}
      primaryAction={primaryAction}
      secondaryAction={secondaryAction}
      className={className}
    />
  );
}

// =============================================================================
// Default Export
// =============================================================================

export default AdminSupportEmptyState;
