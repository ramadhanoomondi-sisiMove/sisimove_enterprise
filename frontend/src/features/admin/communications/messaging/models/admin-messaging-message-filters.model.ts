
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Messaging Message Filters Model
 * -----------------------------------------------------------------------------
 *
 * Filter options for querying Admin Messaging Messages.
 *
 * These filters align with the backend MessagingMessagesController.
 *
 * -----------------------------------------------------------------------------
 */

import {
  AdminMessagingMessageStatus,
  AdminMessagingMessageType,
} from './admin-messaging-message.enums';

/**
 * Filters supported when listing Messaging Messages.
 */
export interface AdminMessagingMessageFilters {
  conversationPublicId?: string;
  senderPublicId?: string;
  status?: AdminMessagingMessageStatus;
  type?: AdminMessagingMessageType;
  assetPublicId?: string;
}
