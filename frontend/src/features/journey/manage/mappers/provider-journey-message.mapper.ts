
// -----------------------------------------------------------------------------
// Path: src/features/provider/journey-management/mappers/provider-journey-message.mapper.ts
// -----------------------------------------------------------------------------
//
// sisiMove — Provider Journey Message Mapper
//
// Responsibilities:
// - map Messaging Message API responses into Provider Journey Message models;
// - preserve backend-provided message identities;
// - preserve backend-provided message type and lifecycle status;
// - preserve backend-provided message-type predicates;
// - preserve backend-provided lifecycle predicates;
// - preserve backend-provided payload predicates;
// - convert serialized timestamp values into Date instances;
// - map individual messages and message collections.
//
// Architectural rules:
// - Messaging remains a separate bounded context.
// - This mapper does not resolve Journey or Conversation identities.
// - This mapper does not derive message lifecycle state.
// - This mapper does not derive message-type predicates.
// - This mapper does not derive payload predicates.
// - This mapper does not perform authorization.
// - This mapper does not perform business validation.
// - This mapper does not mutate API response objects.
//
// -----------------------------------------------------------------------------

// =============================================================================
// Models
// =============================================================================

import type {
  ProviderJourneyMessage,
  ProviderJourneyMessageCollection,
} from '../models/provider-journey-message.model';

// =============================================================================
// API Response
// =============================================================================

/**
 * Timestamp values received from the serialized Messaging API response.
 *
 * The backend response mapper exposes Date values. Over HTTP, these values
 * are normally serialized as ISO date strings.
 */
type ProviderJourneyMessageResponseTimestamp = string | Date;

/**
 * Messaging Message response contract.
 *
 * This mirrors the backend MessagingMessageResponse while accounting for
 * timestamp serialization at the HTTP boundary.
 *
 * All message state and predicates are supplied by the backend.
 */
export interface ProviderJourneyMessageResponse
  extends Omit<
    ProviderJourneyMessage,
    | 'sentAt'
    | 'editedAt'
    | 'deletedAt'
    | 'moderatedAt'
    | 'createdAt'
    | 'updatedAt'
  > {
  readonly sentAt: ProviderJourneyMessageResponseTimestamp;

  readonly editedAt:
    | ProviderJourneyMessageResponseTimestamp
    | undefined;

  readonly deletedAt:
    | ProviderJourneyMessageResponseTimestamp
    | undefined;

  readonly moderatedAt:
    | ProviderJourneyMessageResponseTimestamp
    | undefined;

  readonly createdAt: ProviderJourneyMessageResponseTimestamp;

  readonly updatedAt: ProviderJourneyMessageResponseTimestamp;
}

// =============================================================================
// Mapper
// =============================================================================

export class ProviderJourneyMessageMapper {
  // ===========================================================================
  // API Response -> Model
  // ===========================================================================

  /**
   * Maps a Messaging Message API response into a Provider Journey Message.
   *
   * Backend-provided predicates are copied directly without recalculation.
   */
  public static fromResponse(
    response: ProviderJourneyMessageResponse,
  ): ProviderJourneyMessage {
    if (response === undefined || response === null) {
      throw new Error('Provider Journey Message response is required.');
    }

    return {
      // -----------------------------------------------------------------------
      // Identity
      // -----------------------------------------------------------------------

      publicId: response.publicId,

      conversationPublicId: response.conversationPublicId,

      senderPublicId: response.senderPublicId,

      // -----------------------------------------------------------------------
      // Message
      // -----------------------------------------------------------------------

      type: response.type,

      status: response.status,

      content: response.content,

      assetPublicId: response.assetPublicId,

      // -----------------------------------------------------------------------
      // Message Type Predicates
      // -----------------------------------------------------------------------

      isText: response.isText,

      isImage: response.isImage,

      isFile: response.isFile,

      isSystem: response.isSystem,

      // -----------------------------------------------------------------------
      // Lifecycle Predicates
      // -----------------------------------------------------------------------

      isSent: response.isSent,

      isEdited: response.isEdited,

      isDeleted: response.isDeleted,

      isModerated: response.isModerated,

      isUsable: response.isUsable,

      canBeModified: response.canBeModified,

      canBeEdited: response.canBeEdited,

      canBeDeleted: response.canBeDeleted,

      canBeModerated: response.canBeModerated,

      // -----------------------------------------------------------------------
      // Payload Predicates
      // -----------------------------------------------------------------------

      hasContent: response.hasContent,

      hasAsset: response.hasAsset,

      // -----------------------------------------------------------------------
      // Lifecycle Timestamps
      // -----------------------------------------------------------------------

      sentAt: this.toDate(response.sentAt),

      editedAt: this.toOptionalDate(response.editedAt),

      deletedAt: this.toOptionalDate(response.deletedAt),

      moderatedAt: this.toOptionalDate(response.moderatedAt),

      // -----------------------------------------------------------------------
      // Audit Timestamps
      // -----------------------------------------------------------------------

      createdAt: this.toDate(response.createdAt),

      updatedAt: this.toDate(response.updatedAt),
    };
  }

  // ===========================================================================
  // API Response Collection -> Model Collection
  // ===========================================================================

  /**
   * Maps a collection of Messaging Message API responses.
   */
  public static fromResponseCollection(
    responses: readonly ProviderJourneyMessageResponse[],
  ): ProviderJourneyMessageCollection {
    if (responses === undefined || responses === null) {
      throw new Error(
        'Provider Journey Message response collection is required.',
      );
    }

    return responses.map((response) => this.fromResponse(response));
  }

  // ===========================================================================
  // Date Mapping
  // ===========================================================================

  /**
   * Converts a required serialized timestamp into a defensive Date instance.
   */
  private static toDate(
    value: ProviderJourneyMessageResponseTimestamp,
  ): Date {
    return new Date(value);
  }

  /**
   * Converts an optional serialized timestamp into a Date instance.
   */
  private static toOptionalDate(
    value: ProviderJourneyMessageResponseTimestamp | undefined,
  ): Date | undefined {
    return value !== undefined ? this.toDate(value) : undefined;
  }
}

// =============================================================================
// Default Export
// =============================================================================

export default ProviderJourneyMessageMapper;
