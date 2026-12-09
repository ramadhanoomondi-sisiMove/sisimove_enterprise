
import {
  MessagingLoadingState,
} from '@/components/admin/communications/messaging/shared';

// =============================================================================
// Conversations Loading
// =============================================================================

export default function AdminMessagingConversationsLoading() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="h-7 w-64 animate-pulse rounded-md bg-[var(--surface)]" />

        <div className="h-4 w-full max-w-2xl animate-pulse rounded-md bg-[var(--surface)]" />
      </div>

      <MessagingLoadingState
        variant="skeleton"
        rows={6}
        label="Loading conversations..."
      />
    </div>
  );
}
