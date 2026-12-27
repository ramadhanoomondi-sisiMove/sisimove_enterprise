
// -----------------------------------------------------------------------------
// Path: src/features/provider/journey-management/api/journey-management-messages.api.ts
// -----------------------------------------------------------------------------
//
// sisiMove — Journey Management Messages API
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

export interface SendProviderJourneyMessageRequest {
  readonly type: string;
  readonly content?: string;
  readonly assetPublicId?: string;
}

export interface EditProviderJourneyMessageRequest {
  readonly content: string;
}

// =============================================================================
// Query Options Mapper
// =============================================================================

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
  // ---------------------------------------------------------------------------

  public editMessage(
    conversationPublicId: string,
    messagePublicId: string,
    request: EditProviderJourneyMessageRequest,
    options?: RequestOptions,
  ): Promise<ProviderJourneyMessage> {
    const endpoint =
      `${JOURNEY_MANAGEMENT_ENDPOINTS.messages.conversationMessages(
        conversationPublicId,
      )}/${encodeURIComponent(messagePublicId)}`;

    return authenticatedApiClient.patch<ProviderJourneyMessage>(
      endpoint,
      request,
      options,
    );
  }

  // ---------------------------------------------------------------------------
  // Delete Message
  // ---------------------------------------------------------------------------

  public deleteMessage(
    conversationPublicId: string,
    messagePublicId: string,
    options?: RequestOptions,
  ): Promise<ProviderJourneyMessage> {
    const endpoint =
      `${JOURNEY_MANAGEMENT_ENDPOINTS.messages.conversationMessages(
        conversationPublicId,
      )}/${encodeURIComponent(messagePublicId)}/delete`;

    return authenticatedApiClient.patch<ProviderJourneyMessage>(
      endpoint,
      {},
      options,
    );
  }

  // ---------------------------------------------------------------------------
  // Moderate Message
  // ---------------------------------------------------------------------------

  public moderateMessage(
    conversationPublicId: string,
    messagePublicId: string,
    options?: RequestOptions,
  ): Promise<ProviderJourneyMessage> {
    const endpoint =
      `${JOURNEY_MANAGEMENT_ENDPOINTS.messages.conversationMessages(
        conversationPublicId,
      )}/${encodeURIComponent(messagePublicId)}/moderate`;

    return authenticatedApiClient.patch<ProviderJourneyMessage>(
      endpoint,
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
