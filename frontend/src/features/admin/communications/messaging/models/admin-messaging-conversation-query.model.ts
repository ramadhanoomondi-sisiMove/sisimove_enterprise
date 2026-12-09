
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Messaging Conversation Query Model
 * -----------------------------------------------------------------------------
 *
 * Query parameters for retrieving Admin Messaging Conversations.
 *
 * These fields align with the filters supported by the backend
 * ConversationsController.
 *
 * -----------------------------------------------------------------------------
 */

import type {
  AdminMessagingConversationFilters,
} from './admin-messaging-conversation-filters.model';

/**
 * Query parameters for listing Messaging Conversations.
 */
export type AdminMessagingConversationQuery =
  AdminMessagingConversationFilters;
