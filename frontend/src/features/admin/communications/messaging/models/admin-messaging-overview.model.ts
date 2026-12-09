
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Messaging Overview Model
 * -----------------------------------------------------------------------------
 *
 * Frontend model for the Admin Messaging overview.
 *
 * This model describes the summary data presented on the Messaging dashboard.
 *
 * -----------------------------------------------------------------------------
 */

import {
  AdminMessagingConversationStatus,
  AdminMessagingConversationType,
} from './admin-messaging-conversation.enums';

import {
  AdminMessagingMessageStatus,
  AdminMessagingMessageType,
} from './admin-messaging-message.enums';

/**
 * Messaging conversation summary.
 */
export interface AdminMessagingConversationSummary {
  total: number;
  active: number;
  closed: number;
  byType: Record<AdminMessagingConversationType, number>;
  byStatus: Record<AdminMessagingConversationStatus, number>;
}

/**
 * Messaging message summary.
 */
export interface AdminMessagingMessageSummary {
  total: number;
  sent: number;
  edited: number;
  deleted: number;
  moderated: number;
  byType: Record<AdminMessagingMessageType, number>;
  byStatus: Record<AdminMessagingMessageStatus, number>;
}

/**
 * Admin Messaging overview model.
 */
export interface AdminMessagingOverview {
  conversations: AdminMessagingConversationSummary;
  messages: AdminMessagingMessageSummary;
}
