
// -----------------------------------------------------------------------------
// Path: src/features/provider/journey-management/mappers/provider-journey-conversation.mapper.ts
// -----------------------------------------------------------------------------
//
// sisiMove — Provider Journey Conversation Mapper
//
// Responsibilities:
// - map Messaging Conversation API responses into frontend conversation models;
// - map conversation participant responses into frontend participant models;
// - map conversation response collections;
// - map participant collections;
// - convert serialized timestamps into Date instances;
// - preserve backend-provided lifecycle and permission predicates.
//
// Architectural rules:
// - Messaging remains a separate bounded context.
// - Conversation identity is represented by publicId.
// - Journey identity is represented by journeyPublicId.
// - Participant identity is represented by participant publicId.
// - Backend-provided predicates are preserved without recalculation.
// - No frontend-derived lifecycle or permission state is introduced.
//
// -----------------------------------------------------------------------------
//
// This mapper does NOT:
// - perform API requests;
// - perform authorization;
// - perform business validation;
// - derive conversation lifecycle state;
// - derive participant lifecycle state;
// - derive messaging permissions;
// - mutate API responses;
// - mutate conversation models;
// - access persistence models.
//
// -----------------------------------------------------------------------------

// =============================================================================
// Models
// =============================================================================

import type {
  ProviderJourneyConversation,
  ProviderJourneyConversationCollection,
  ProviderJourneyConversationParticipant,
  ProviderJourneyConversationParticipantCollection,
} from '../models/provider-journey-conversation.model';

// =============================================================================
// Participant Response
// =============================================================================

/**
 * API response representation of a Messaging Conversation Participant.
 *
 * Timestamp fields accept either serialized ISO date strings or Date
 * instances, depending on the API client response configuration.
 */
export interface ProviderJourneyConversationParticipantResponse
  extends Omit<
    ProviderJourneyConversationParticipant,
    | 'joinedAt'
    | 'leftAt'
    | 'removedAt'
    | 'lastReadAt'
    | 'createdAt'
    | 'updatedAt'
  > {
  readonly joinedAt: string | Date;
  readonly leftAt: string | Date | undefined;
  readonly removedAt: string | Date | undefined;
  readonly lastReadAt: string | Date | undefined;
  readonly createdAt: string | Date;
  readonly updatedAt: string | Date;
}

// =============================================================================
// Conversation Response
// =============================================================================

/**
 * API response representation of a Messaging Conversation.
 *
 * Mirrors MessagingConversationResponse from the Messaging bounded context.
 *
 * Participant responses are mapped separately so their timestamp fields
 * can be converted into Date instances.
 */
export interface ProviderJourneyConversationResponse
  extends Omit<
    ProviderJourneyConversation,
    | 'participants'
    | 'lastMessageAt'
    | 'closedAt'
    | 'createdAt'
    | 'updatedAt'
  > {
  readonly participants: readonly ProviderJourneyConversationParticipantResponse[];

  readonly lastMessageAt: string | Date | undefined;
  readonly closedAt: string | Date | undefined;
  readonly createdAt: string | Date;
  readonly updatedAt: string | Date;
}

// =============================================================================
// Mapper
// =============================================================================

export class ProviderJourneyConversationMapper {
  // ===========================================================================
  // Response -> Conversation Model
  // ===========================================================================

  /**
   * Maps a conversation API response into a frontend conversation model.
   *
   * Backend-provided predicates and collection state are preserved.
   */
  public static fromResponse(
    response: ProviderJourneyConversationResponse,
  ): ProviderJourneyConversation {
    if (response === undefined || response === null) {
      throw new Error('Provider Journey Conversation response is required.');
    }

    return {
      // -----------------------------------------------------------------------
      // Identity
      // -----------------------------------------------------------------------

      publicId: response.publicId,

      journeyPublicId: response.journeyPublicId,

      bookingPublicId: response.bookingPublicId,

      // -----------------------------------------------------------------------
      // Conversation
      // -----------------------------------------------------------------------

      type: response.type,

      status: response.status,

      // -----------------------------------------------------------------------
      // Conversation Type Predicates
      // -----------------------------------------------------------------------

      isJourneyConversation: response.isJourneyConversation,

      isDirectConversation: response.isDirectConversation,

      // -----------------------------------------------------------------------
      // Lifecycle Predicates
      // -----------------------------------------------------------------------

      isActive: response.isActive,

      isClosed: response.isClosed,

      isUsable: response.isUsable,

      canBeModified: response.canBeModified,

      canReceiveMessages: response.canReceiveMessages,

      canBeClosed: response.canBeClosed,

      // -----------------------------------------------------------------------
      // Booking State
      // -----------------------------------------------------------------------

      hasBooking: response.hasBooking,

      // -----------------------------------------------------------------------
      // Participant State
      // -----------------------------------------------------------------------

      participantCount: response.participantCount,

      hasParticipants: response.hasParticipants,

      participants: this.fromParticipantResponseCollection(
        response.participants,
      ),

      // -----------------------------------------------------------------------
      // Message State
      // -----------------------------------------------------------------------

      messageCount: response.messageCount,

      hasMessages: response.hasMessages,

      // -----------------------------------------------------------------------
      // Message Activity
      // -----------------------------------------------------------------------

      lastMessageAt: this.toOptionalDate(response.lastMessageAt),

      // -----------------------------------------------------------------------
      // Closure
      // -----------------------------------------------------------------------

      closedAt: this.toOptionalDate(response.closedAt),

      // -----------------------------------------------------------------------
      // Audit
      // -----------------------------------------------------------------------

      createdAt: this.toDate(response.createdAt),

      updatedAt: this.toDate(response.updatedAt),
    };
  }

  // ===========================================================================
  // Response Collection -> Conversation Collection
  // ===========================================================================

  /**
   * Maps a collection of conversation API responses.
   */
  public static fromResponseCollection(
    responses: readonly ProviderJourneyConversationResponse[],
  ): ProviderJourneyConversationCollection {
    if (!Array.isArray(responses)) {
      throw new Error('Provider Journey Conversation response collection is required.');
    }

    return responses.map((response) => this.fromResponse(response));
  }

  // ===========================================================================
  // Participant Response -> Participant Model
  // ===========================================================================

  /**
   * Maps a participant API response into a frontend participant model.
   *
   * Participant lifecycle and messaging permission predicates are copied
   * directly from the backend response.
   */
  public static fromParticipantResponse(
    response: ProviderJourneyConversationParticipantResponse,
  ): ProviderJourneyConversationParticipant {
    if (response === undefined || response === null) {
      throw new Error(
        'Provider Journey Conversation Participant response is required.',
      );
    }

    return {
      // -----------------------------------------------------------------------
      // Identity
      // -----------------------------------------------------------------------

      publicId: response.publicId,

      memberPublicId: response.memberPublicId,

      // -----------------------------------------------------------------------
      // Role
      // -----------------------------------------------------------------------

      role: response.role,

      isProvider: response.isProvider,

      isPassenger: response.isPassenger,

      // -----------------------------------------------------------------------
      // Lifecycle
      // -----------------------------------------------------------------------

      status: response.status,

      isActive: response.isActive,

      hasLeft: response.hasLeft,

      isRemoved: response.isRemoved,

      isUsable: response.isUsable,

      canBeModified: response.canBeModified,

      canLeave: response.canLeave,

      canBeRemoved: response.canBeRemoved,

      canReadMessages: response.canReadMessages,

      canSendMessages: response.canSendMessages,

      // -----------------------------------------------------------------------
      // Membership
      // -----------------------------------------------------------------------

      joinedAt: this.toDate(response.joinedAt),

      leftAt: this.toOptionalDate(response.leftAt),

      removedAt: this.toOptionalDate(response.removedAt),

      // -----------------------------------------------------------------------
      // Read State
      // -----------------------------------------------------------------------

      hasReadPosition: response.hasReadPosition,

      lastReadAt: this.toOptionalDate(response.lastReadAt),

      // -----------------------------------------------------------------------
      // Audit
      // -----------------------------------------------------------------------

      createdAt: this.toDate(response.createdAt),

      updatedAt: this.toDate(response.updatedAt),
    };
  }

  // ===========================================================================
  // Participant Response Collection -> Participant Collection
  // ===========================================================================

  /**
   * Maps a collection of participant API responses.
   */
  public static fromParticipantResponseCollection(
    responses: readonly ProviderJourneyConversationParticipantResponse[],
  ): ProviderJourneyConversationParticipantCollection {
    if (!Array.isArray(responses)) {
      throw new Error(
        'Provider Journey Conversation Participant response collection is required.',
      );
    }

    return responses.map((response) =>
      this.fromParticipantResponse(response),
    );
  }

  // ===========================================================================
  // Date Conversion
  // ===========================================================================

  /**
   * Converts a required timestamp into a defensive Date instance.
   */
  private static toDate(value: string | Date): Date {
    if (value === undefined || value === null) {
      throw new Error('A required conversation timestamp is missing.');
    }

    const date = value instanceof Date ? new Date(value.getTime()) : new Date(value);

    if (Number.isNaN(date.getTime())) {
      throw new Error('A conversation timestamp is invalid.');
    }

    return date;
  }

  /**
   * Converts an optional timestamp into a defensive Date instance.
   *
   * Undefined remains undefined.
   */
  private static toOptionalDate(
    value: string | Date | undefined,
  ): Date | undefined {
    if (value === undefined) {
      return undefined;
    }

    return this.toDate(value);
  }
}

// =============================================================================
// Default Export
// =============================================================================

export default ProviderJourneyConversationMapper;
