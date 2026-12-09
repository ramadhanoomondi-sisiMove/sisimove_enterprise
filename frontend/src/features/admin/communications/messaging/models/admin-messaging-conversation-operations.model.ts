
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Messaging Conversation Operations Model
 * -----------------------------------------------------------------------------
 *
 * Operation capabilities for Admin Messaging Conversations.
 *
 * These capabilities align with the backend conversation response mapper.
 *
 * -----------------------------------------------------------------------------
 */

/**
 * Available conversation operations.
 */
export interface AdminMessagingConversationOperations {
  canCreate: boolean;
  canRead: boolean;
  canModify: boolean;
  canClose: boolean;
}
