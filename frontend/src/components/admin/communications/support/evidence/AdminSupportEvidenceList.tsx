
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Evidence List
 * -----------------------------------------------------------------------------
 *
 * Displays the evidence records associated with a support case.
 *
 * Responsibilities:
 *
 * - Render evidence records in chronological order.
 * - Display loading, error, and empty states.
 * - Allow parent-provided actions for individual evidence records.
 * - Preserve the original evidence collection.
 * - Keep evidence permissions and mutations in the parent.
 *
 * -----------------------------------------------------------------------------
 */

import type { ReactNode } from 'react';

import type { AdminSupportEvidence } from '@/features/admin/communications/support';

import { AdminSupportEvidenceItem } from './AdminSupportEvidenceItem';

import {
  AdminSupportEmptyState,
  AdminSupportErrorState,
  AdminSupportLoadingState,
} from '../shared';

// =============================================================================
// Types
// =============================================================================

export interface AdminSupportEvidenceListProps {
  /** Evidence records belonging to the support case. */
  evidence: readonly AdminSupportEvidence[];

  /** Whether the evidence collection is loading. */
  isLoading?: boolean;

  /** Whether loading the evidence collection failed. */
  isError?: boolean;

  /** Error returned by the evidence query. */
  error?: Error | null;

  /** Retry callback for a failed evidence query. */
  onRetry?: () => void;

  /** Render actions for an individual evidence record. */
  renderActions?: (item: AdminSupportEvidence) => ReactNode;

  /** Whether evidence interactions should be disabled. */
  disabled?: boolean;

  /** Optional empty-state description. */
  emptyMessage?: string;

  /** Additional CSS classes. */
  className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function AdminSupportEvidenceList({
  evidence,
  isLoading = false,
  isError = false,
  error,
  onRetry,
  renderActions,
  disabled = false,
  emptyMessage = 'Evidence submitted for this support case will appear here.',
  className,
}: AdminSupportEvidenceListProps) {
  // ---------------------------------------------------------------------------
  // Loading State
  // ---------------------------------------------------------------------------

  if (isLoading) {
    return (
      <AdminSupportLoadingState
        variant="skeleton"
        rows={3}
        label="Loading evidence..."
        className={className}
      />
    );
  }

  // ---------------------------------------------------------------------------
  // Error State
  // ---------------------------------------------------------------------------

  if (isError) {
    return (
      <AdminSupportErrorState
        title="Unable to load evidence"
        description={
          error?.message ||
          'There was a problem retrieving the support case evidence.'
        }
        retryAction={
          onRetry
            ? {
                label: 'Try again',
                onClick: onRetry,
              }
            : undefined
        }
        className={className}
      />
    );
  }

  // ---------------------------------------------------------------------------
  // Empty State
  // ---------------------------------------------------------------------------

  if (evidence.length === 0) {
    return (
      <AdminSupportEmptyState
        title="No evidence submitted"
        description={emptyMessage}
        className={className}
      />
    );
  }

  // ---------------------------------------------------------------------------
  // Chronological Ordering
  // ---------------------------------------------------------------------------

  const chronologicalEvidence = [...evidence].sort(
    (firstItem, secondItem) =>
      firstItem.createdAt.getTime() - secondItem.createdAt.getTime(),
  );

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <section
      aria-label="Support case evidence"
      className={className}
    >
      <ol className="space-y-4">
        {chronologicalEvidence.map((item) => (
          <li key={item.publicId}>
            <AdminSupportEvidenceItem
              evidence={item}
              actions={
                !disabled
                  ? renderActions?.(item)
                  : undefined
              }
            />
          </li>
        ))}
      </ol>
    </section>
  );
}
