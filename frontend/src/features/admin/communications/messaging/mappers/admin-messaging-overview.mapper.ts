
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Messaging Overview Mapper
 * -----------------------------------------------------------------------------
 *
 * Builds the Admin Messaging overview from loaded conversation and message
 * records.
 *
 * This is a frontend aggregation mapper, not a backend response mapper.
 *
 * -----------------------------------------------------------------------------
 */

import {
  AdminMessagingConversationStatus,
  AdminMessagingConversationType,
  AdminMessagingMessageStatus,
  AdminMessagingMessageType,
} from '../models/admin-messaging.enums';

import type {
  AdminMessagingOverview,
} from '../models/admin-messaging-overview.model';

import type {
  AdminMessagingConversation,
} from '../models/admin-messaging-conversation.model';

import type {
  AdminMessagingMessage,
} from '../models/admin-messaging-message.model';

/**
 * Builds Admin Messaging overview statistics.
 */
export class AdminMessagingOverviewMapper {
  /**
   * Creates an overview from loaded conversation and message records.
   */
  public static toModel(
    conversations: AdminMessagingConversation[],
    messages: AdminMessagingMessage[],
  ): AdminMessagingOverview {
    const conversationByType: Record<
      AdminMessagingConversationType,
      number
    > = {
      [AdminMessagingConversationType.JOURNEY]: 0,
      [AdminMessagingConversationType.DIRECT]: 0,
    };

    const conversationByStatus: Record<
      AdminMessagingConversationStatus,
      number
    > = {
      [AdminMessagingConversationStatus.ACTIVE]: 0,
      [AdminMessagingConversationStatus.CLOSED]: 0,
    };

    const messageByType: Record<
      AdminMessagingMessageType,
      number
    > = {
      [AdminMessagingMessageType.TEXT]: 0,
      [AdminMessagingMessageType.IMAGE]: 0,
      [AdminMessagingMessageType.FILE]: 0,
      [AdminMessagingMessageType.SYSTEM]: 0,
    };

    const messageByStatus: Record<
      AdminMessagingMessageStatus,
      number
    > = {
      [AdminMessagingMessageStatus.SENT]: 0,
      [AdminMessagingMessageStatus.EDITED]: 0,
      [AdminMessagingMessageStatus.DELETED]: 0,
      [AdminMessagingMessageStatus.MODERATED]: 0,
    };

    for (const conversation of conversations) {
      conversationByType[conversation.type]++;
      conversationByStatus[conversation.status]++;
    }

    for (const message of messages) {
      messageByType[message.type]++;
      messageByStatus[message.status]++;
    }

    return {
      conversations: {
        total: conversations.length,
        active: conversationByStatus[
          AdminMessagingConversationStatus.ACTIVE
        ],
        closed: conversationByStatus[
          AdminMessagingConversationStatus.CLOSED
        ],
        byType: conversationByType,
        byStatus: conversationByStatus,
      },

      messages: {
        total: messages.length,
        sent: messageByStatus[AdminMessagingMessageStatus.SENT],
        edited: messageByStatus[AdminMessagingMessageStatus.EDITED],
        deleted: messageByStatus[AdminMessagingMessageStatus.DELETED],
        moderated: messageByStatus[AdminMessagingMessageStatus.MODERATED],
        byType: messageByType,
        byStatus: messageByStatus,
      },
    };
  }
}
