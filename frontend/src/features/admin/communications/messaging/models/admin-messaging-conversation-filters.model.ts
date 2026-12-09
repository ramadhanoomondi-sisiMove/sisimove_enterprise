
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Messaging Conversation Filters Model
 * -----------------------------------------------------------------------------
 *
 * Filter options for querying Admin Messaging Conversations.
 *
 * These filters align with the backend ConversationsController.
 *
 * -----------------------------------------------------------------------------
 */

import {
  AdminMessagingConversationStatus,
  AdminMessagingConversationType,
} from './admin-messaging-conversation.enums';

/**
 * Filters supported when listing Messaging Conversations.
 */
export interface AdminMessagingConversationFilters {
  type?: AdminMessagingConversationType;
  status?: AdminMessagingConversationStatus;
}
