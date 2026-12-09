
import {
  MessagingStatusBadge,
} from '@/components/admin/communications/messaging/shared';

import {
  AdminMessagingParticipantStatus,
} from '@/features/admin/communications/messaging/models';

// =============================================================================
// Types
// =============================================================================

export interface MessagingParticipantStatusBadgeProps {
  readonly status: AdminMessagingParticipantStatus;
}

// =============================================================================
// Component
// =============================================================================

export function MessagingParticipantStatusBadge({
  status,
}: MessagingParticipantStatusBadgeProps) {
  return (
    <MessagingStatusBadge status={status} />
  );
}
