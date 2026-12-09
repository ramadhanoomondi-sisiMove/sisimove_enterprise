
import { Button } from '@/components/ui';

import type {
  AdminMessagingConversation,
} from '@/features/admin/communications/messaging/models/admin-messaging-conversation.model';

// =============================================================================
// Types
// =============================================================================

export interface MessagingConversationActionsMenuProps {
  readonly conversation: AdminMessagingConversation;
  readonly onClose?: (
    conversation: AdminMessagingConversation,
  ) => void;
  readonly className?: string;
}

// =============================================================================
// Messaging Conversation Actions Menu
// =============================================================================

export function MessagingConversationActionsMenu({
  conversation,
  onClose,
  className,
}: MessagingConversationActionsMenuProps) {
  return (
    <div
      className={className ?? 'flex flex-wrap items-center gap-2'}
      aria-label={`Actions for conversation ${conversation.publicId}`}
    >
      {conversation.canBeClosed && (
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={() => onClose?.(conversation)}
          disabled={!onClose}
        >
          Close conversation
        </Button>
      )}
    </div>
  );
}
