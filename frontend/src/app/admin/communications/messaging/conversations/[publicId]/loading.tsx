
import {
  MessagingLoadingState,
} from '@/components/admin/communications/messaging/shared';

export default function AdminMessagingConversationDetailsLoading() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="h-7 w-64 animate-pulse rounded-md bg-[var(--background-muted)]" />
        <div className="h-4 w-96 max-w-full animate-pulse rounded-md bg-[var(--background-muted)]" />
      </div>

      <MessagingLoadingState
        variant="skeleton"
        rows={6}
        label="Loading conversation details..."
      />
    </div>
  );
}
