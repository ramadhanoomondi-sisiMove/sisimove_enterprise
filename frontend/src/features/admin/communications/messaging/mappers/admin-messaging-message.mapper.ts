
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Messaging Message Mapper
 * -----------------------------------------------------------------------------
 *
 * Maps Messaging Message API responses into frontend models.
 *
 * Backend response fields must remain aligned with the
 * MessagingMessageResponse contract.
 *
 * -----------------------------------------------------------------------------
 */

import type {
  AdminMessagingMessage,
} from '../models/admin-messaging-message.model';

/**
 * Date values received from the API.
 */
type ApiDate = string | Date;

/**
 * Message API response shape.
 */
export type AdminMessagingMessageApiResponse = Omit<
  AdminMessagingMessage,
  | 'sentAt'
  | 'editedAt'
  | 'deletedAt'
  | 'moderatedAt'
  | 'createdAt'
  | 'updatedAt'
> & {
  sentAt: ApiDate;
  editedAt?: ApiDate;
  deletedAt?: ApiDate;
  moderatedAt?: ApiDate;
  createdAt: ApiDate;
  updatedAt: ApiDate;
};

/**
 * Maps Messaging Message API responses.
 */
export class AdminMessagingMessageMapper {
  /**
   * Maps an API response into an Admin Messaging Message model.
   */
  public static toModel(
    response: AdminMessagingMessageApiResponse,
  ): AdminMessagingMessage {
    return {
      ...response,

      sentAt: new Date(response.sentAt),

      editedAt: response.editedAt
        ? new Date(response.editedAt)
        : undefined,

      deletedAt: response.deletedAt
        ? new Date(response.deletedAt)
        : undefined,

      moderatedAt: response.moderatedAt
        ? new Date(response.moderatedAt)
        : undefined,

      createdAt: new Date(response.createdAt),
      updatedAt: new Date(response.updatedAt),
    };
  }

  /**
   * Maps multiple message API responses.
   */
  public static toModels(
    responses: AdminMessagingMessageApiResponse[],
  ): AdminMessagingMessage[] {
    return responses.map((response) => this.toModel(response));
  }
}
