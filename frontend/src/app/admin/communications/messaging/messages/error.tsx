
'use client';

/* -----------------------------------------------------------------------------
 * sisiMove — Admin Messaging Messages Error
 * -----------------------------------------------------------------------------
 *
 * Error boundary for the Messaging Message directory route.
 *
 * -----------------------------------------------------------------------------
 */

import {
  MessagingErrorState,
} from '@/components/admin/communications/messaging/shared';

// =============================================================================
// Types
// =============================================================================

interface AdminMessagingMessagesErrorProps {
  readonly error: Error & { digest?: string };
  readonly reset: () => void;
}

// =============================================================================
// Error
// =============================================================================

export default function AdminMessagingMessagesError({
  error,
  reset,
}: AdminMessagingMessagesErrorProps) {
  return (
    <div className="space-y-4">
      <MessagingErrorState
        title="Unable to load messages"
        description={
          error.message ||
          'An unexpected error occurred while loading the messaging message directory.'
        }
        retryAction={{
          label: 'Try again',
          onClick: reset,
        }}
      />
    </div>
  );
}
