
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Support Participant List
// -----------------------------------------------------------------------------
//
// Displays participants associated with a support case.
//
// Responsibilities:
//
// - Render a collection of participant cards.
// - Handle loading and error states.
// - Display an empty state when no participants exist.
// - Support optional participant-specific actions.
// - Allow parent components to handle participant selection.
// - Keep data retrieval and mutations outside this component.
//
// -----------------------------------------------------------------------------

import type { ReactNode } from 'react';

import type {
  AdminSupportParticipant,
} from '@/features/admin/communications/support';

import { AdminSupportEmptyState } from '../shared/AdminSupportEmptyState';
import { AdminSupportErrorState } from '../shared/AdminSupportErrorState';
import { AdminSupportLoadingState } from '../shared/AdminSupportLoadingState';

import { AdminSupportParticipantCard } from './AdminSupportParticipantCard';

// =============================================================================
// Types
// =============================================================================

export interface AdminSupportParticipantListProps {
  /** Participants associated with the support case. */
  participants: readonly AdminSupportParticipant[];

  /** Whether participant records are loading. */
  isLoading?: boolean;

  /** Whether the participant query failed. */
  isError?: boolean;

  /** Optional query error. */
  error?: Error | null;

  /** Called when the administrator retries a failed request. */
  onRetry?: () => void;

  /** Optional participant-specific action renderer. */
  renderActions?: (
    participant: AdminSupportParticipant,
  ) => ReactNode;

  /** Whether participant actions are disabled. */
  disabled?: boolean;

  /** Message displayed when no participants exist. */
  emptyMessage?: string;

  /** Additional container classes. */
  className?: string;
}

// =============================================================================
// Constants
// =============================================================================

const DEFAULT_EMPTY_MESSAGE =
  'No participants have been added to this support case.';

// =============================================================================
// Component
// =============================================================================

export function AdminSupportParticipantList({
  participants,
  isLoading = false,
  isError = false,
  error = null,
  onRetry,
  renderActions,
  disabled = false,
  emptyMessage = DEFAULT_EMPTY_MESSAGE,
  className,
}: AdminSupportParticipantListProps) {
  // ---------------------------------------------------------------------------
  // Derived State
  // ---------------------------------------------------------------------------

  const hasParticipants = participants.length > 0;

  // ---------------------------------------------------------------------------
  // Loading State
  // ---------------------------------------------------------------------------

  if (isLoading) {
    return (
      <AdminSupportLoadingState
        variant="skeleton"
        rows={4}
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
        title="Unable to load participants"
        description={
          error?.message ??
          'An unexpected error occurred while loading case participants.'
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

  if (!hasParticipants) {
    return (
      <AdminSupportEmptyState
        title="No participants found"
        description={emptyMessage}
        className={className}
      />
    );
  }

  // ---------------------------------------------------------------------------
  // Participant Collection
  // ---------------------------------------------------------------------------

  return (
    <div
      className={className}
      aria-label="Support case participants"
    >
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        {participants.map((participant) => (
          <AdminSupportParticipantCard
            key={participant.publicId}
            participant={participant}
            actions={
              !disabled && renderActions
                ? renderActions(participant)
                : undefined
            }
          />
        ))}
      </div>
    </div>
  );
}

export default AdminSupportParticipantList;
