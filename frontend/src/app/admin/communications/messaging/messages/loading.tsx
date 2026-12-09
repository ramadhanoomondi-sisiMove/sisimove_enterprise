
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Messaging Messages Loading
 * -----------------------------------------------------------------------------
 *
 * Loading fallback for the Messaging Message directory route.
 *
 * -----------------------------------------------------------------------------
 */

import {
  MessagingLoadingState,
} from '@/components/admin/communications/messaging/shared';

// =============================================================================
// Loading
// =============================================================================

export default function AdminMessagingMessagesLoading() {
  return (
    <div className="space-y-6">
      <MessagingLoadingState
        variant="skeleton"
        rows={6}
        label="Loading messages..."
      />
    </div>
  );
}
