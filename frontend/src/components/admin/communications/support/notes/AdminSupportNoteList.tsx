
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Note List
 * -----------------------------------------------------------------------------
 *
 * Displays the internal notes associated with a support case.
 *
 * Responsibilities:
 *
 * - Render notes in chronological order.
 * - Display loading, error, and empty states.
 * - Allow parent-provided actions for individual notes.
 * - Preserve the original notes collection.
 * - Keep note permissions and mutations in the parent.
 *
 * -----------------------------------------------------------------------------
 */

import type { ReactNode } from 'react';

import type { AdminSupportNote } from '@/features/admin/communications/support';

import { AdminSupportNoteItem } from './AdminSupportNoteItem';

import {
  AdminSupportEmptyState,
  AdminSupportErrorState,
  AdminSupportLoadingState,
} from '../shared';

// =============================================================================
// Types
// =============================================================================

export interface AdminSupportNoteListProps {
  /** Notes belonging to the support case. */
  notes: readonly AdminSupportNote[];

  /** Whether the notes collection is loading. */
  isLoading?: boolean;

  /** Whether loading the notes collection failed. */
  isError?: boolean;

  /** Error returned by the notes query. */
  error?: Error | null;

  /** Retry callback for a failed notes query. */
  onRetry?: () => void;

  /** Render actions for an individual note. */
  renderActions?: (note: AdminSupportNote) => ReactNode;

  /** Whether note interactions should be disabled. */
  disabled?: boolean;

  /** Optional empty-state description. */
  emptyMessage?: string;

  /** Additional CSS classes. */
  className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function AdminSupportNoteList({
  notes,
  isLoading = false,
  isError = false,
  error,
  onRetry,
  renderActions,
  disabled = false,
  emptyMessage = 'Internal notes added to this support case will appear here.',
  className,
}: AdminSupportNoteListProps) {
  // ---------------------------------------------------------------------------
  // Loading State
  // ---------------------------------------------------------------------------

  if (isLoading) {
    return (
      <AdminSupportLoadingState
        variant="skeleton"
        rows={3}
        label="Loading internal notes..."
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
        title="Unable to load internal notes"
        description={
          error?.message ||
          'There was a problem retrieving the support case notes.'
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

  if (notes.length === 0) {
    return (
      <AdminSupportEmptyState
        title="No internal notes yet"
        description={emptyMessage}
        className={className}
      />
    );
  }

  // ---------------------------------------------------------------------------
  // Chronological Ordering
  // ---------------------------------------------------------------------------

  const chronologicalNotes = [...notes].sort(
    (firstNote, secondNote) =>
      firstNote.createdAt.getTime() - secondNote.createdAt.getTime(),
  );

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <section
      aria-label="Support case internal notes"
      className={className}
    >
      <ol className="space-y-4">
        {chronologicalNotes.map((note) => (
          <li key={note.publicId}>
            <AdminSupportNoteItem
              note={note}
              actions={
                !disabled
                  ? renderActions?.(note)
                  : undefined
              }
            />
          </li>
        ))}
      </ol>
    </section>
  );
}
