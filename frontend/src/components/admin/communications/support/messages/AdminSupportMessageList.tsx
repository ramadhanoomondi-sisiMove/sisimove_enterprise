
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Message List
 * -----------------------------------------------------------------------------
 *
 * Displays the messages associated with a support case.
 *
 * Responsibilities:
 *
 * - Render messages in chronological order.
 * - Display loading, error, and empty states.
 * - Allow the parent component to provide message-specific actions.
 * - Keep message permissions and action availability in the parent.
 * - Preserve the original message collection.
 *
 * -----------------------------------------------------------------------------
 */

import type { ReactNode } from 'react';

import type { AdminSupportMessage } from '@/features/admin/communications/support';

import { AdminSupportMessageItem } from './AdminSupportMessageItem';

import {
  AdminSupportEmptyState,
  AdminSupportErrorState,
  AdminSupportLoadingState,
} from '../shared';

// =============================================================================
// Types
// =============================================================================

export interface AdminSupportMessageListProps {
  /** Messages belonging to the support case. */
  messages: readonly AdminSupportMessage[];

  /** Whether the message collection is loading. */
  isLoading?: boolean;

  /** Whether loading the message collection failed. */
  isError?: boolean;

  /** Error returned by the message query. */
  error?: Error | null;

  /** Retry callback for a failed message query. */
  onRetry?: () => void;

  /** Render actions for an individual message. */
  renderActions?: (message: AdminSupportMessage) => ReactNode;

  /** Whether message interactions should be disabled. */
  disabled?: boolean;

  /** Optional empty-state description. */
  emptyMessage?: string;

  /** Additional CSS classes. */
  className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function AdminSupportMessageList({
  messages,
  isLoading = false,
  isError = false,
  error,
  onRetry,
  renderActions,
  disabled = false,
  emptyMessage = 'Messages will appear here when the conversation begins.',
  className,
}: AdminSupportMessageListProps) {
  // ---------------------------------------------------------------------------
  // Loading State
  // ---------------------------------------------------------------------------

  if (isLoading) {
    return (
      <AdminSupportLoadingState
        variant="skeleton"
        rows={4}
        label="Loading messages..."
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
        title="Unable to load messages"
        description={
          error?.message ||
          'There was a problem retrieving the support conversation.'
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

  if (messages.length === 0) {
    return (
      <AdminSupportEmptyState
        title="No messages yet"
        description={emptyMessage}
        className={className}
      />
    );
  }

  // ---------------------------------------------------------------------------
  // Chronological Ordering
  // ---------------------------------------------------------------------------

  const chronologicalMessages = [...messages].sort(
    (firstMessage, secondMessage) =>
      firstMessage.sentAt.getTime() - secondMessage.sentAt.getTime(),
  );

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <section
      aria-label="Support case messages"
      className={className}
    >
      <ol className="space-y-4">
        {chronologicalMessages.map((message) => (
          <li key={message.publicId}>
            <AdminSupportMessageItem
              message={message}
              actions={
                !disabled
                  ? renderActions?.(message)
                  : undefined
              }
            />
          </li>
        ))}
      </ol>
    </section>
  );
}
