
import { Button } from '@/components/ui';

import type {
  AdminMessagingParticipant,
} from '@/features/admin/communications/messaging/models/admin-messaging-participant.model';

import { cn } from '@/foundation/utils/cn';

// =============================================================================
// Types
// =============================================================================

export interface MessagingParticipantActionsMenuProps {
  readonly participant: AdminMessagingParticipant;

  readonly onMarkRead?: (
    participant: AdminMessagingParticipant,
  ) => void;

  readonly onRemove?: (
    participant: AdminMessagingParticipant,
  ) => void;

  readonly onLeave?: (
    participant: AdminMessagingParticipant,
  ) => void;

  readonly className?: string;
}

// =============================================================================
// Messaging Participant Actions Menu
// =============================================================================

export function MessagingParticipantActionsMenu({
  participant,
  onMarkRead,
  onRemove,
  onLeave,
  className,
}: MessagingParticipantActionsMenuProps) {
  const canMarkRead =
    participant.canReadMessages && Boolean(onMarkRead);

  const canRemove =
    participant.canBeRemoved && Boolean(onRemove);

  const canLeave =
    participant.canLeave && Boolean(onLeave);

  const hasActions =
    canMarkRead || canRemove || canLeave;

  if (!hasActions) {
    return null;
  }

  return (
    <div
      className={cn(
        'flex flex-wrap items-center gap-2',
        className,
      )}
      aria-label={`Actions for participant ${participant.publicId}`}
    >
      {canMarkRead && (
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={() => onMarkRead?.(participant)}
        >
          Mark as read
        </Button>
      )}

      {canRemove && (
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={() => onRemove?.(participant)}
        >
          Remove participant
        </Button>
      )}

      {canLeave && (
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={() => onLeave?.(participant)}
        >
          Leave conversation
        </Button>
      )}
    </div>
  );
}
