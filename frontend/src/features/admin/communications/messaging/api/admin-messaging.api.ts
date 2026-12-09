
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Messaging API
 * -----------------------------------------------------------------------------
 *
 * Feature-level API façade.
 *
 * Exposes conversation and message operations through one shared entry point.
 *
 * -----------------------------------------------------------------------------
 */

import {
  adminMessagingConversationsApi,
} from './admin-messaging-conversations.api';

import {
  adminMessagingMessagesApi,
} from './admin-messaging-messages.api';

// =============================================================================
// API
// =============================================================================

export class AdminMessagingApi {
  /**
   * Conversation operations.
   */
  public readonly conversations =
    adminMessagingConversationsApi;

  /**
   * Message operations.
   */
  public readonly messages =
    adminMessagingMessagesApi;
}

// =============================================================================
// Shared API Instance
// =============================================================================

export const adminMessagingApi = new AdminMessagingApi();
