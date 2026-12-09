
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Messaging Message Query Model
 * -----------------------------------------------------------------------------
 *
 * Query parameters for retrieving Admin Messaging Messages.
 *
 * These fields align with the filters supported by the backend
 * MessagingMessagesController.
 *
 * -----------------------------------------------------------------------------
 */

import type {
  AdminMessagingMessageFilters,
} from './admin-messaging-message-filters.model';

/**
 * Query parameters for listing Messaging Messages.
 */
export type AdminMessagingMessageQuery =
  AdminMessagingMessageFilters;
