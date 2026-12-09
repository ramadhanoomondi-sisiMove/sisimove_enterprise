
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Messaging Conversations API
 * -----------------------------------------------------------------------------
 *
 * Handles conversation-related HTTP requests.
 *
 * All requests use the shared authenticated API client.
 *
 * -----------------------------------------------------------------------------
 */

import {
  authenticatedApiClient,
} from '@/features/authentication/http/authenticated-api-client';

import {
  ADMIN_MESSAGING_CONVERSATION_ENDPOINTS,
  ADMIN_MESSAGING_PARTICIPANT_ENDPOINTS,
} from './admin-messaging.endpoints';

import {
  AdminMessagingConversationMapper,
  type AdminMessagingConversationApiResponse,
} from '../mappers/admin-messaging-conversation.mapper';

import type {
  AdminMessagingConversation,
  AdminMessagingConversationQuery,
} from '../models';

// =============================================================================
// Request Types
// =============================================================================

export interface CreateAdminMessagingConversationRequest {
  type: AdminMessagingConversation['type'];
  journeyPublicId: string;
  bookingPublicId?: string;
}

export interface AddAdminMessagingParticipantRequest {
  readonly memberPublicId: string;
  readonly role: 'PROVIDER' | 'PASSENGER';
}

// =============================================================================
// API
// =============================================================================

export class AdminMessagingConversationsApi {
  /**
   * Retrieve conversations.
   */
  async list(
    query?: AdminMessagingConversationQuery,
  ): Promise<AdminMessagingConversation[]> {
    const response =
      await authenticatedApiClient.get<
        AdminMessagingConversationApiResponse[]
      >(
        ADMIN_MESSAGING_CONVERSATION_ENDPOINTS.LIST,
      );

    const conversations =
      AdminMessagingConversationMapper.toModels(response);

    if (!query) {
      return conversations;
    }

    return conversations.filter((conversation) => {
      const matchesType =
        !query.type || conversation.type === query.type;

      const matchesStatus =
        !query.status || conversation.status === query.status;

      return matchesType && matchesStatus;
    });
  }

  /**
   * Retrieve a conversation by its public ID.
   */
  async getById(
    publicId: string,
  ): Promise<AdminMessagingConversation> {
    const response =
      await authenticatedApiClient.get<
        AdminMessagingConversationApiResponse
      >(
        ADMIN_MESSAGING_CONVERSATION_ENDPOINTS.GET_BY_ID(publicId),
      );

    return AdminMessagingConversationMapper.toModel(response);
  }

  /**
   * Retrieve the conversation associated with a journey.
   */
  async getByJourney(
    journeyPublicId: string,
  ): Promise<AdminMessagingConversation> {
    const response =
      await authenticatedApiClient.get<
        AdminMessagingConversationApiResponse
      >(
        ADMIN_MESSAGING_CONVERSATION_ENDPOINTS.GET_BY_JOURNEY(
          journeyPublicId,
        ),
      );

    return AdminMessagingConversationMapper.toModel(response);
  }

  /**
   * Retrieve the conversation associated with a booking.
   */
  async getByBooking(
    bookingPublicId: string,
  ): Promise<AdminMessagingConversation> {
    const response =
      await authenticatedApiClient.get<
        AdminMessagingConversationApiResponse
      >(
        ADMIN_MESSAGING_CONVERSATION_ENDPOINTS.GET_BY_BOOKING(
          bookingPublicId,
        ),
      );

    return AdminMessagingConversationMapper.toModel(response);
  }

  /**
   * Create a conversation.
   */
  async create(
    payload: CreateAdminMessagingConversationRequest,
  ): Promise<AdminMessagingConversation> {
    const response =
      await authenticatedApiClient.post<
        AdminMessagingConversationApiResponse
      >(
        ADMIN_MESSAGING_CONVERSATION_ENDPOINTS.CREATE,
        payload,
      );

    return AdminMessagingConversationMapper.toModel(response);
  }

  /**
   * Add a participant to a conversation.
   */
  async addParticipant(
    conversationPublicId: string,
    payload: AddAdminMessagingParticipantRequest,
  ): Promise<AdminMessagingConversation> {
    const response =
      await authenticatedApiClient.post<
        AdminMessagingConversationApiResponse
      >(
        ADMIN_MESSAGING_PARTICIPANT_ENDPOINTS.ADD(
          conversationPublicId,
        ),
        payload,
      );

    return AdminMessagingConversationMapper.toModel(response);
  }

  /**
   * Leave a conversation.
   */
  async leaveParticipant(
    conversationPublicId: string,
    participantPublicId: string,
  ): Promise<AdminMessagingConversation> {
    const response =
      await authenticatedApiClient.patch<
        AdminMessagingConversationApiResponse
      >(
        ADMIN_MESSAGING_PARTICIPANT_ENDPOINTS.LEAVE(
          conversationPublicId,
          participantPublicId,
        ),
      );

    return AdminMessagingConversationMapper.toModel(response);
  }

  /**
   * Remove a participant from a conversation.
   */
  async removeParticipant(
    conversationPublicId: string,
    participantPublicId: string,
  ): Promise<AdminMessagingConversation> {
    const response =
      await authenticatedApiClient.patch<
        AdminMessagingConversationApiResponse
      >(
        ADMIN_MESSAGING_PARTICIPANT_ENDPOINTS.REMOVE(
          conversationPublicId,
          participantPublicId,
        ),
      );

    return AdminMessagingConversationMapper.toModel(response);
  }

  /**
   * Mark a participant's conversation as read.
   */
  async markParticipantRead(
    conversationPublicId: string,
    participantPublicId: string,
  ): Promise<AdminMessagingConversation> {
    const response =
      await authenticatedApiClient.patch<
        AdminMessagingConversationApiResponse
      >(
        ADMIN_MESSAGING_PARTICIPANT_ENDPOINTS.MARK_READ(
          conversationPublicId,
          participantPublicId,
        ),
      );

    return AdminMessagingConversationMapper.toModel(response);
  }

  /**
   * Close a conversation.
   */
  async close(
    publicId: string,
  ): Promise<AdminMessagingConversation> {
    const response =
      await authenticatedApiClient.patch<
        AdminMessagingConversationApiResponse
      >(
        ADMIN_MESSAGING_CONVERSATION_ENDPOINTS.CLOSE(publicId),
      );

    return AdminMessagingConversationMapper.toModel(response);
  }
}

// =============================================================================
// Shared API Instance
// =============================================================================

export const adminMessagingConversationsApi =
  new AdminMessagingConversationsApi();
