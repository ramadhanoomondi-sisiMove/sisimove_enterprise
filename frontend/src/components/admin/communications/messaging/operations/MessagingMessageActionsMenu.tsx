
import { Button } from '@/components/ui';

import type {
  AdminMessagingMessage,
} from '@/features/admin/communications/messaging/models/admin-messaging-message.model';

// =============================================================================
// Types
// =============================================================================

export interface MessagingMessageActionsMenuProps {
  readonly message: AdminMessagingMessage;
  readonly onEdit?: (message: AdminMessagingMessage) => void;
  readonly onDelete?: (message: AdminMessagingMessage) => void;
  readonly onModerate?: (message: AdminMessagingMessage) => void;
  readonly className?: string;
}

// =============================================================================
// Messaging Message Actions Menu
// =============================================================================

export function MessagingMessageActionsMenu({
  message,
  onEdit,
  onDelete,
  onModerate,
  className,
}: MessagingMessageActionsMenuProps) {
  return (
    <div
      className={className ?? 'flex flex-wrap items-center gap-2'}
      aria-label={`Actions for message ${message.publicId}`}
    >
      {message.canBeEdited && (
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={() => onEdit?.(message)}
          disabled={!onEdit}
        >
          Edit
        </Button>
      )}

      {message.canBeDeleted && (
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={() => onDelete?.(message)}
          disabled={!onDelete}
        >
          Delete
        </Button>
      )}

      {message.canBeModerated && (
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={() => onModerate?.(message)}
          disabled={!onModerate}
        >
          Moderate
        </Button>
      )}
    </div>
  );
}
