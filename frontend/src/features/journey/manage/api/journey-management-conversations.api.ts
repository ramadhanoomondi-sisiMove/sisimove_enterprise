
// -----------------------------------------------------------------------------
// Path: src/features/provider/journey-management/api/journey-management-conversations.api.ts
// -----------------------------------------------------------------------------
//
// sisiMove — Journey Management Conversations API
//
// Responsibilities:
// - retrieve Messaging Conversations;
// - retrieve conversations associated with a Journey;
// - retrieve conversations associated with a Booking;
// - retrieve a conversation by its public identifier;
// - support the backend's conversation type and status query filters;
// - map API responses into frontend conversation models;
// - delegate endpoint construction to the Journey Management endpoint registry.
//
// Architectural rules:
// - Messaging remains a separate bounded context.
// - Journey identity is not used as conversation identity.
// - Conversation identity is represented by conversationPublicId.
// - This adapter does not implement conversation business rules.
// - This adapter does not derive conversation lifecycle state.
// - Backend-provided predicates are preserved by the response mapper.
//
// -----------------------------------------------------------------------------

// =============================================================================
// HTTP Client
// =============================================================================

import {
  authenticatedApiClient,
} from '@/features/authentication/http/authenticated-api-client';

import type {
  RequestOptions,
} from '@/foundation/http';

// =============================================================================
// Endpoints
// =============================================================================

import {
  JOURNEY_MANAGEMENT_ENDPOINTS,
} from './journey-management.endpoints';

// =============================================================================
// Models
// =============================================================================

import type {
  ProviderJourneyConversation,
  ProviderJourneyConversationCollection,
} from '../models/provider-journey-conversation.model';

// =============================================================================
// Mapper
// =============================================================================

import {
  ProviderJourneyConversationMapper,
  type ProviderJourneyConversationResponse,
} from '../mappers/provider-journey-conversation.mapper';

// =============================================================================
// Query
// =============================================================================

/**
 * Supported Messaging Conversation query filters.
 *
 * The backend conversation list endpoint supports type and status filters.
 */
export interface ProviderJourneyConversationsQuery {
  readonly type?: string;
  readonly status?: string;
}

// =============================================================================
// Query Options Mapper
// =============================================================================

/**
 * Combines conversation filters with existing request query options.
 *
 * Existing request options are preserved, while explicitly supplied
 * conversation filters are applied to the resulting query.
 */
function toConversationQueryOptions(
  query?: ProviderJourneyConversationsQuery,
  options?: RequestOptions,
): RequestOptions {
  if (!query) {
    return options ?? {};
  }

  return {
    ...options,
    query: {
      ...options?.query,
      ...query,
    },
  };
}

// =============================================================================
// API
// =============================================================================

export class JourneyManagementConversationsApi {
  // ===========================================================================
  // Get Conversations
  // ===========================================================================

  /**
   * Retrieves Messaging Conversations using optional type and status filters.
   *
   * GET /messaging/conversations
   */
  public async getConversations(
    query?: ProviderJourneyConversationsQuery,
    options?: RequestOptions,
  ): Promise<ProviderJourneyConversationCollection> {
    const responses =
      await authenticatedApiClient.get<
        ProviderJourneyConversationResponse[]
      >(
        JOURNEY_MANAGEMENT_ENDPOINTS.conversations.list(),
        toConversationQueryOptions(query, options),
      );

    return ProviderJourneyConversationMapper.fromResponseCollection(
      responses,
    );
  }

  // ===========================================================================
  // Get Conversations By Journey
  // ===========================================================================

  /**
   * Retrieves Messaging Conversations associated with a Journey.
   *
   * GET /messaging/conversations/journey/:journeyPublicId
   */
  public async getConversationsByJourney(
    journeyPublicId: string,
    options?: RequestOptions,
  ): Promise<ProviderJourneyConversationCollection> {
    const responses =
      await authenticatedApiClient.get<
        ProviderJourneyConversationResponse[]
      >(
        JOURNEY_MANAGEMENT_ENDPOINTS.conversations.byJourney(
          journeyPublicId,
        ),
        options,
      );

    return ProviderJourneyConversationMapper.fromResponseCollection(
      responses,
    );
  }

  // ===========================================================================
  // Get Conversations By Booking
  // ===========================================================================

  /**
   * Retrieves Messaging Conversations associated with a Booking.
   *
   * GET /messaging/conversations/booking/:bookingPublicId
   */
  public async getConversationsByBooking(
    bookingPublicId: string,
    options?: RequestOptions,
  ): Promise<ProviderJourneyConversationCollection> {
    const responses =
      await authenticatedApiClient.get<
        ProviderJourneyConversationResponse[]
      >(
        JOURNEY_MANAGEMENT_ENDPOINTS.conversations.byBooking(
          bookingPublicId,
        ),
        options,
      );

    return ProviderJourneyConversationMapper.fromResponseCollection(
      responses,
    );
  }

  // ===========================================================================
  // Get Conversation
  // ===========================================================================

  /**
   * Retrieves an individual Messaging Conversation by its public identifier.
   *
   * GET /messaging/conversations/:conversationPublicId
   */
  public async getConversation(
    conversationPublicId: string,
    options?: RequestOptions,
  ): Promise<ProviderJourneyConversation | null> {
    const response =
      await authenticatedApiClient.get<
        ProviderJourneyConversationResponse | null
      >(
        JOURNEY_MANAGEMENT_ENDPOINTS.conversations.detail(
          conversationPublicId,
        ),
        options,
      );

    if (response === null) {
      return null;
    }

    return ProviderJourneyConversationMapper.fromResponse(response);
  }
}

// =============================================================================
// Shared Instance
// =============================================================================

export const journeyManagementConversationsApi =
  new JourneyManagementConversationsApi();

// =============================================================================
// Default Export
// =============================================================================

export default journeyManagementConversationsApi;
