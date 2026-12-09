
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Messaging Messages API
 * -----------------------------------------------------------------------------
 *
 * Handles message-related HTTP requests.
 *
 * All requests use the shared authenticated API client.
 *
 * -----------------------------------------------------------------------------
 */

import {
  authenticatedApiClient,
} from '@/features/authentication/http/authenticated-api-client';

import {
  ADMIN_MESSAGING_MESSAGE_ENDPOINTS,
} from './admin-messaging.endpoints';

import {
  AdminMessagingMessageMapper,
  type AdminMessagingMessageApiResponse,
} from '../mappers/admin-messaging-message.mapper';

import type {
  AdminMessagingMessage,
  AdminMessagingMessageQuery,
  AdminMessagingMessageType,
} from '../models';

// =============================================================================
// Request Types
// =============================================================================

/**
 * Request payload for sending a message.
 *
 * Sender identity and sent timestamp are established by the backend.
 */
export interface SendAdminMessagingMessageRequest {
  type: AdminMessagingMessageType;
  content?: string;
  assetPublicId?: string;
}

/**
 * Request payload for editing a message.
 *
 * The backend establishes the editing member and edited timestamp.
 */
export interface EditAdminMessagingMessageRequest {
  content: string;
}

// =============================================================================
// Query String
// =============================================================================

/**
 * Converts supported message query values into URL query parameters.
 */
const buildMessageQueryString = (
  query?: AdminMessagingMessageQuery,
): string => {
  if (!query) {
    return '';
  }

  const params = new URLSearchParams();

  for (const [key, value] of Object.entries(query)) {
    if (value === undefined || value === null || value === '') {
      continue;
    }

    params.set(key, String(value));
  }

  const queryString = params.toString();

  return queryString ? `?${queryString}` : '';
};

// =============================================================================
// API
// =============================================================================

export class AdminMessagingMessagesApi {
  /**
   * Retrieve messages, optionally filtered by supported query fields.
   */
  async list(
    query?: AdminMessagingMessageQuery,
  ): Promise<AdminMessagingMessage[]> {
    const endpoint =
      ADMIN_MESSAGING_MESSAGE_ENDPOINTS.LIST +
      buildMessageQueryString(query);

    const response =
      await authenticatedApiClient.get<
        AdminMessagingMessageApiResponse[]
      >(endpoint);

    return AdminMessagingMessageMapper.toModels(response);
  }

  /**
   * Retrieve a message by its public ID.
   */
  async getById(
    publicId: string,
  ): Promise<AdminMessagingMessage | null> {
    const response =
      await authenticatedApiClient.get<
        AdminMessagingMessageApiResponse | null
      >(
        ADMIN_MESSAGING_MESSAGE_ENDPOINTS.GET_BY_ID(publicId),
      );

    return response
      ? AdminMessagingMessageMapper.toModel(response)
      : null;
  }

  /**
   * Send a message into a conversation.
   */
  async send(
    conversationPublicId: string,
    payload: SendAdminMessagingMessageRequest,
  ): Promise<AdminMessagingMessage> {
    const response =
      await authenticatedApiClient.post<
        AdminMessagingMessageApiResponse
      >(
        ADMIN_MESSAGING_MESSAGE_ENDPOINTS.SEND(
          conversationPublicId,
        ),
        payload,
      );

    return AdminMessagingMessageMapper.toModel(response);
  }

  /**
   * Edit a message.
   */
  async edit(
    conversationPublicId: string,
    messagePublicId: string,
    payload: EditAdminMessagingMessageRequest,
  ): Promise<AdminMessagingMessage> {
    const response =
      await authenticatedApiClient.patch<
        AdminMessagingMessageApiResponse
      >(
        ADMIN_MESSAGING_MESSAGE_ENDPOINTS.EDIT(
          conversationPublicId,
          messagePublicId,
        ),
        payload,
      );

    return AdminMessagingMessageMapper.toModel(response);
  }

  /**
   * Delete a message.
   *
   * The backend does not require a request body.
   */
  async delete(
    conversationPublicId: string,
    messagePublicId: string,
  ): Promise<AdminMessagingMessage> {
    const response =
      await authenticatedApiClient.patch<
        AdminMessagingMessageApiResponse
      >(
        ADMIN_MESSAGING_MESSAGE_ENDPOINTS.DELETE(
          conversationPublicId,
          messagePublicId,
        ),
      );

    return AdminMessagingMessageMapper.toModel(response);
  }

  /**
   * Moderate a message.
   *
   * The backend does not require a request body.
   */
  async moderate(
    conversationPublicId: string,
    messagePublicId: string,
  ): Promise<AdminMessagingMessage> {
    const response =
      await authenticatedApiClient.patch<
        AdminMessagingMessageApiResponse
      >(
        ADMIN_MESSAGING_MESSAGE_ENDPOINTS.MODERATE(
          conversationPublicId,
          messagePublicId,
        ),
      );

    return AdminMessagingMessageMapper.toModel(response);
  }
}

// =============================================================================
// Shared API Instance
// =============================================================================

export const adminMessagingMessagesApi =
  new AdminMessagingMessagesApi();
