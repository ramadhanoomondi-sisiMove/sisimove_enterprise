
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Messaging Operations Model
 * -----------------------------------------------------------------------------
 *
 * Aggregate model for Admin Messaging operation capabilities.
 *
 * Detailed operation contracts are maintained in their respective models.
 *
 * -----------------------------------------------------------------------------
 */

import type {
  AdminMessagingConversationOperations,
} from './admin-messaging-conversation-operations.model';

import type {
  AdminMessagingParticipantOperations,
} from './admin-messaging-participant-operations.model';

import type {
  AdminMessagingMessageOperations,
} from './admin-messaging-message-operations.model';

/**
 * Admin Messaging operation capabilities.
 */
export interface AdminMessagingOperations {
  conversations: AdminMessagingConversationOperations;
  participants: AdminMessagingParticipantOperations;
  messages: AdminMessagingMessageOperations;
}
