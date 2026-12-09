
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Messaging Participant Mapper
 * -----------------------------------------------------------------------------
 *
 * Maps Messaging Conversation Participant API responses into frontend models.
 *
 * Backend response fields must remain aligned with the
 * MessagingConversationParticipantResponse contract.
 *
 * -----------------------------------------------------------------------------
 */

import type {
  AdminMessagingParticipant,
} from '../models/admin-messaging-participant.model';

/**
 * Date values received from the API.
 */
type ApiDate = string | Date;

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
 * Maps Messaging Conversation Participant API responses.
 */
export class AdminMessagingParticipantMapper {
  /**
   * Maps an API response into an Admin Messaging Participant model.
   */
  public static toModel(
    response: AdminMessagingParticipantApiResponse,
  ): AdminMessagingParticipant {
    return {
      ...response,

      joinedAt: new Date(response.joinedAt),

      leftAt: response.leftAt
        ? new Date(response.leftAt)
        : undefined,

      removedAt: response.removedAt
        ? new Date(response.removedAt)
        : undefined,

      lastReadAt: response.lastReadAt
        ? new Date(response.lastReadAt)
        : undefined,

      createdAt: new Date(response.createdAt),
      updatedAt: new Date(response.updatedAt),
    };
  }

  /**
   * Maps multiple participant API responses.
   */
  public static toModels(
    responses: AdminMessagingParticipantApiResponse[],
  ): AdminMessagingParticipant[] {
    return responses.map((response) => this.toModel(response));
  }
}
