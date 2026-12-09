
import {
  MessagingLoadingState,
} from '@/components/admin/communications/messaging/shared';

export default function AdminMessagingMessageLoading() {
  return (
    <MessagingLoadingState
      variant="skeleton"
      rows={5}
      label="Loading message details..."
    />
  );
}
