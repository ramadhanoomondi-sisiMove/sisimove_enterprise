
import type {
  AdminMessagingConversation,
  AdminMessagingMessage,
  AdminMessagingParticipant,
} from '@/features/admin/communications/messaging/models';

import { cn } from '@/foundation/utils/cn';

import { MessagingConversationIdentityPanel } from './MessagingConversationIdentityPanel';
import { MessagingConversationInformation } from './MessagingConversationInformation';
import { MessagingConversationLifecyclePanel } from './MessagingConversationLifecyclePanel';
import { MessagingConversationJourneyPanel } from './MessagingConversationJourneyPanel';
import { MessagingConversationBookingPanel } from './MessagingConversationBookingPanel';
import { MessagingConversationAuditInformation } from './MessagingConversationAuditInformation';

import { MessagingParticipantList } from '../participants/MessagingParticipantList';
import { MessagingConversationActivityPanel } from '../activity/MessagingConversationActivityPanel';

// =============================================================================
// Types
// =============================================================================

export interface MessagingConversationDetailsLayoutProps {
  readonly conversation: AdminMessagingConversation;
  readonly messages: AdminMessagingMessage[];

  readonly onMarkParticipantRead?: (
    participant: AdminMessagingParticipant,
  ) => void;

  readonly onRemoveParticipant?: (
    participant: AdminMessagingParticipant,
  ) => void;

  readonly onLeaveConversation?: (
    participant: AdminMessagingParticipant,
  ) => void;

  readonly className?: string;
}

// =============================================================================
// Messaging Conversation Details Layout
// =============================================================================

export function MessagingConversationDetailsLayout({
  conversation,
  messages,
  onMarkParticipantRead,
  onRemoveParticipant,
  onLeaveConversation,
  className,
}: MessagingConversationDetailsLayoutProps) {
  return (
    <div className={cn('space-y-6', className)}>
      {/* Conversation Identity */}

      <MessagingConversationIdentityPanel
        conversation={conversation}
      />

      {/* Conversation Information */}

      <MessagingConversationInformation
        conversation={conversation}
      />

      {/* Conversation Lifecycle */}

      <MessagingConversationLifecyclePanel
        conversation={conversation}
      />

      {/* Journey and Booking References */}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <MessagingConversationJourneyPanel
          conversation={conversation}
        />

        <MessagingConversationBookingPanel
          conversation={conversation}
        />
      </div>

      {/* Participants */}

      <MessagingParticipantList
        participants={conversation.participants}
        onMarkRead={onMarkParticipantRead}
        onRemove={onRemoveParticipant}
        onLeave={onLeaveConversation}
      />

      {/* Conversation Activity */}

      <MessagingConversationActivityPanel
        messages={messages}
      />

      {/* Audit Information */}

      <MessagingConversationAuditInformation
        conversation={conversation}
      />
    </div>
  );
}
