
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Messaging Conversation Mapper
 * -----------------------------------------------------------------------------
 *
 * Maps Messaging Conversation API responses into frontend models.
 *
 * Backend response fields must remain aligned with the
 * MessagingConversationResponse contract.
 *
 * -----------------------------------------------------------------------------
 */

import type {
  AdminMessagingConversation,
} from '../models/admin-messaging-conversation.model';

import type {
  AdminMessagingParticipant,
} from '../models/admin-messaging-participant.model';

import {
  AdminMessagingParticipantMapper,
} from './admin-messaging-participant.mapper';

/**
 * Date values received from the API.
 */
type ApiDate = string | Date;

/**
 * Conversation API response shape.
 *
 * Dates are represented as strings after JSON serialization.
 */
export type AdminMessagingConversationApiResponse = Omit<
  AdminMessagingConversation,
  | 'participants'
  | 'lastMessageAt'
  | 'closedAt'
  | 'createdAt'
  | 'updatedAt'
> & {
  participants: AdminMessagingParticipantApiResponse[];
  lastMessageAt?: ApiDate;
  closedAt?: ApiDate;
  createdAt: ApiDate;
  updatedAt: ApiDate;
};

/**
 * Participant API response shape.
 */
export type AdminMessagingParticipantApiResponse = Omit<
  AdminMessagingParticipant,
  | 'joinedAt'
  | 'leftAt'
  | 'removedAt'
  | 'lastReadAt'
  | 'createdAt'
  | 'updatedAt'
> & {
  joinedAt: ApiDate;
  leftAt?: ApiDate;
  removedAt?: ApiDate;
  lastReadAt?: ApiDate;
  createdAt: ApiDate;
  updatedAt: ApiDate;
};

/**
 * Maps Messaging Conversation API responses.
 */
export class AdminMessagingConversationMapper {
  /**
   * Maps an API response into an Admin Messaging Conversation model.
   */
  public static toModel(
    response: AdminMessagingConversationApiResponse,
  ): AdminMessagingConversation {
    return {
      ...response,

      participants: response.participants.map((participant) =>
        AdminMessagingParticipantMapper.toModel(participant),
      ),

      lastMessageAt: response.lastMessageAt
        ? new Date(response.lastMessageAt)
        : undefined,

      closedAt: response.closedAt
        ? new Date(response.closedAt)
        : undefined,

      createdAt: new Date(response.createdAt),
      updatedAt: new Date(response.updatedAt),
    };
  }

  /**
   * Maps multiple conversation API responses.
   */
  public static toModels(
    responses: AdminMessagingConversationApiResponse[],
  ): AdminMessagingConversation[] {
    return responses.map((response) => this.toModel(response));
  }
}
