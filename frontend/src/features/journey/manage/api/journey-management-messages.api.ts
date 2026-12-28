
// -----------------------------------------------------------------------------
// Path: src/features/provider/journey-management/api/journey-management-messages.api.ts
// -----------------------------------------------------------------------------
//
// sisiMove — Journey Management Messages API
//
// Responsibilities:
// - retrieve messages using supported Messaging query filters;
// - retrieve a message by its public identifier;
// - send messages to a Messaging Conversation;
// - edit, delete, and moderate messages;
// - delegate endpoint construction to the Journey Management endpoint registry.
//
// Sender identity is derived by the backend from the authenticated Identity.
// The frontend must never submit senderPublicId when sending a message.
//
// -----------------------------------------------------------------------------

import {
  authenticatedApiClient,
} from '@/features/authentication/http/authenticated-api-client';

import type {
  RequestOptions,
} from '@/foundation/http';

import {
  JOURNEY_MANAGEMENT_ENDPOINTS,
} from './journey-management.endpoints';

import type {
  ProviderJourneyMessage,
  ProviderJourneyMessageCollection,
} from '../models/provider-journey-message.model';

// =============================================================================
// Query
// =============================================================================

export interface ProviderJourneyMessagesQuery {
  readonly conversationPublicId?: string;
  readonly senderPublicId?: string;
  readonly status?: string;
  readonly type?: string;
  readonly assetPublicId?: string;
}

// =============================================================================
// Request DTOs
// =============================================================================

/**
 * Request payload for sending a message.
 *
 * senderPublicId is intentionally excluded. The backend derives the sender
 * from the authenticated Identity.
 */
export interface SendProviderJourneyMessageRequest {
  readonly type: string;
  readonly content?: string;
  readonly assetPublicId?: string;
}

/**
 * Request payload for editing a message.
 */
export interface EditProviderJourneyMessageRequest {
  readonly content: string;
}

// =============================================================================
// Query Options Mapper
// =============================================================================

/**
 * Combines Messaging filters with any existing request query options.
 *
 * Existing request options are preserved, while explicitly supplied message
 * filters are applied to the resulting query.
 */
function toMessageQueryOptions(
  query?: ProviderJourneyMessagesQuery,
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

export class JourneyManagementMessagesApi {
  // ---------------------------------------------------------------------------
  // Get Messages
  // GET /messaging/messages
  // ---------------------------------------------------------------------------

  public getMessages(
    query?: ProviderJourneyMessagesQuery,
    options?: RequestOptions,
  ): Promise<ProviderJourneyMessageCollection> {
    return authenticatedApiClient.get<ProviderJourneyMessageCollection>(
      JOURNEY_MANAGEMENT_ENDPOINTS.messages.list(),
      toMessageQueryOptions(query, options),
    );
  }

  // ---------------------------------------------------------------------------
  // Get Message
  // GET /messaging/messages/:messagePublicId
  // ---------------------------------------------------------------------------

  public getMessage(
    messagePublicId: string,
    options?: RequestOptions,
  ): Promise<ProviderJourneyMessage | null> {
    return authenticatedApiClient.get<ProviderJourneyMessage | null>(
      JOURNEY_MANAGEMENT_ENDPOINTS.messages.detail(messagePublicId),
      options,
    );
  }

  // ---------------------------------------------------------------------------
  // Send Message
  // POST /messaging/conversations/:conversationPublicId/messages
  // ---------------------------------------------------------------------------

  public sendMessage(
    conversationPublicId: string,
    request: SendProviderJourneyMessageRequest,
    options?: RequestOptions,
  ): Promise<ProviderJourneyMessage> {
    return authenticatedApiClient.post<ProviderJourneyMessage>(
      JOURNEY_MANAGEMENT_ENDPOINTS.messages.conversationMessages(
        conversationPublicId,
      ),
      request,
      options,
    );
  }

  // ---------------------------------------------------------------------------
  // Edit Message
  // PATCH /messaging/conversations/:conversationPublicId/messages/:messagePublicId
  // ---------------------------------------------------------------------------

  public editMessage(
    conversationPublicId: string,
    messagePublicId: string,
    request: EditProviderJourneyMessageRequest,
    options?: RequestOptions,
  ): Promise<ProviderJourneyMessage> {
    return authenticatedApiClient.patch<ProviderJourneyMessage>(
      JOURNEY_MANAGEMENT_ENDPOINTS.messages.edit(
        conversationPublicId,
        messagePublicId,
      ),
      request,
      options,
    );
  }

  // ---------------------------------------------------------------------------
  // Delete Message
  // PATCH /messaging/conversations/:conversationPublicId/messages/:messagePublicId/delete
  // ---------------------------------------------------------------------------

  public deleteMessage(
    conversationPublicId: string,
    messagePublicId: string,
    options?: RequestOptions,
  ): Promise<ProviderJourneyMessage> {
    return authenticatedApiClient.patch<ProviderJourneyMessage>(
      JOURNEY_MANAGEMENT_ENDPOINTS.messages.delete(
        conversationPublicId,
        messagePublicId,
      ),
      {},
      options,
    );
  }

  // ---------------------------------------------------------------------------
  // Moderate Message
  // PATCH /messaging/conversations/:conversationPublicId/messages/:messagePublicId/moderate
  // ---------------------------------------------------------------------------

  public moderateMessage(
    conversationPublicId: string,
    messagePublicId: string,
    options?: RequestOptions,
  ): Promise<ProviderJourneyMessage> {
    return authenticatedApiClient.patch<ProviderJourneyMessage>(
      JOURNEY_MANAGEMENT_ENDPOINTS.messages.moderate(
        conversationPublicId,
        messagePublicId,
      ),
      {},
      options,
    );
  }
}

// =============================================================================
// Shared Instance
// =============================================================================

export const journeyManagementMessagesApi =
  new JourneyManagementMessagesApi();
