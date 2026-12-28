
 // -----------------------------------------------------------------------------
 // Path: src/features/provider/journey-management/models/provider-journey-conversation.model.ts
 // -----------------------------------------------------------------------------
 //
 // sisiMove — Provider Journey Conversation Model
 //
 // Responsibilities:
 // - represent an individual Messaging Conversation;
 // - expose the safe public conversation identity;
 // - expose Journey and optional Booking public identities;
 // - represent conversation type and lifecycle status;
 // - expose backend-provided conversation predicates;
 // - expose participant collection state;
 // - represent safe participant identities and lifecycle state;
 // - expose participant read and messaging permissions;
 // - expose message collection state;
 // - represent conversation activity and lifecycle timestamps.
 //
 // Architectural rules:
 // - Messaging remains a separate bounded context.
 // - Journey identity is not used as conversation identity.
 // - Conversation identity is represented by publicId.
 // - Journey identity is represented by journeyPublicId.
 // - Booking identity is represented by bookingPublicId.
 // - Participant identity is represented by participant publicId.
 // - Member identity is represented by memberPublicId.
 // - Lifecycle predicates are supplied by the backend.
 // - Participant predicates are supplied by the backend.
 // - No frontend-derived lifecycle state is introduced.
 //
 // -----------------------------------------------------------------------------

 // =============================================================================
 // Conversation Participant
 // =============================================================================

 /**
  * Represents a participant belonging to a Messaging Conversation.
  *
  * Mirrors MessagingConversationParticipantResponse.
  */
 export interface ProviderJourneyConversationParticipant {
   // ---------------------------------------------------------------------------
   // Identity
   // ---------------------------------------------------------------------------

   /**
    * Public identifier of the Messaging Conversation Participant.
    */
   readonly publicId: string;

   /**
    * Public identifier of the Identity-domain member represented by this
    * participant.
    */
   readonly memberPublicId: string;

   // ---------------------------------------------------------------------------
   // Role
   // ---------------------------------------------------------------------------

   /**
    * Current participant role.
    */
   readonly role: string;

   /**
    * Indicates whether the participant is a provider.
    */
   readonly isProvider: boolean;

   /**
    * Indicates whether the participant is a passenger.
    */
   readonly isPassenger: boolean;

   // ---------------------------------------------------------------------------
   // Lifecycle
   // ---------------------------------------------------------------------------

   /**
    * Current participant lifecycle status.
    */
   readonly status: string;

   /**
    * Indicates whether the participant is active.
    */
   readonly isActive: boolean;

   /**
    * Indicates whether the participant has left the conversation.
    */
   readonly hasLeft: boolean;

   /**
    * Indicates whether the participant has been removed.
    */
   readonly isRemoved: boolean;

   /**
    * Indicates whether the participant is currently usable.
    */
   readonly isUsable: boolean;

   /**
    * Indicates whether the participant can currently be modified.
    */
   readonly canBeModified: boolean;

   /**
    * Indicates whether the participant can currently leave.
    */
   readonly canLeave: boolean;

   /**
    * Indicates whether the participant can currently be removed.
    */
   readonly canBeRemoved: boolean;

   /**
    * Indicates whether the participant can currently read messages.
    */
   readonly canReadMessages: boolean;

   /**
    * Indicates whether the participant can currently send messages.
    */
   readonly canSendMessages: boolean;

   // ---------------------------------------------------------------------------
   // Membership
   // ---------------------------------------------------------------------------

   /**
    * Timestamp when the participant joined the conversation.
    */
   readonly joinedAt: Date;

   /**
    * Timestamp when the participant left the conversation.
    *
    * Undefined when the participant has not left.
    */
   readonly leftAt: Date | undefined;

   /**
    * Timestamp when the participant was removed.
    *
    * Undefined when the participant has not been removed.
    */
   readonly removedAt: Date | undefined;

   // ---------------------------------------------------------------------------
   // Read State
   // ---------------------------------------------------------------------------

   /**
    * Indicates whether the participant has a recorded read position.
    */
   readonly hasReadPosition: boolean;

   /**
    * Timestamp through which the participant has read messages.
    *
    * Undefined when no read timestamp is recorded.
    */
   readonly lastReadAt: Date | undefined;

   // ---------------------------------------------------------------------------
   // Audit
   // ---------------------------------------------------------------------------

   /**
    * Timestamp at which the participant was created.
    */
   readonly createdAt: Date;

   /**
    * Timestamp at which the participant was last updated.
    */
   readonly updatedAt: Date;
 }

// =============================================================================
// Participant Collection
// =============================================================================

export type ProviderJourneyConversationParticipantCollection =
  readonly ProviderJourneyConversationParticipant[];

// =============================================================================
// Conversation
// =============================================================================

/**
 * Represents an individual Messaging Conversation associated with a Journey.
 *
 * Mirrors MessagingConversationResponse.
 */
export interface ProviderJourneyConversation {
  // ---------------------------------------------------------------------------
  // Identity
  // ---------------------------------------------------------------------------

  /**
   * Public identifier of the Messaging Conversation aggregate.
   */
  readonly publicId: string;

  /**
   * Public identifier of the Journey associated with the conversation.
   */
  readonly journeyPublicId: string;

  /**
   * Public identifier of the Booking associated with the conversation.
   *
   * Undefined when no Booking reference exists.
   */
  readonly bookingPublicId: string | undefined;

  // ---------------------------------------------------------------------------
  // Conversation
  // ---------------------------------------------------------------------------

  /**
   * Messaging Conversation type.
   */
  readonly type: string;

  /**
   * Current Messaging Conversation lifecycle status.
   */
  readonly status: string;

  // ---------------------------------------------------------------------------
  // Conversation Type Predicates
  // ---------------------------------------------------------------------------

  /**
   * Indicates whether this is a Journey conversation.
   */
  readonly isJourneyConversation: boolean;

  /**
   * Indicates whether this is a direct conversation.
   */
  readonly isDirectConversation: boolean;

  // ---------------------------------------------------------------------------
  // Lifecycle Predicates
  // ---------------------------------------------------------------------------

  /**
   * Indicates whether the conversation is currently active.
   */
  readonly isActive: boolean;

  /**
   * Indicates whether the conversation is closed.
   */
  readonly isClosed: boolean;

  /**
   * Indicates whether the conversation is currently usable.
   */
  readonly isUsable: boolean;

  /**
   * Indicates whether the conversation can currently be modified.
   */
  readonly canBeModified: boolean;

  /**
   * Indicates whether the conversation can currently receive messages.
   */
  readonly canReceiveMessages: boolean;

  /**
   * Indicates whether the conversation can currently be closed.
   */
  readonly canBeClosed: boolean;

  // ---------------------------------------------------------------------------
  // Booking State
  // ---------------------------------------------------------------------------

  /**
   * Indicates whether the conversation has an associated Booking.
   */
  readonly hasBooking: boolean;

  // ---------------------------------------------------------------------------
  // Participant State
  // ---------------------------------------------------------------------------

  /**
   * Number of participants represented by the aggregate.
   */
  readonly participantCount: number;

  /**
   * Indicates whether the conversation contains participants.
   */
  readonly hasParticipants: boolean;

  /**
   * Participants belonging to the conversation.
   */
  readonly participants: ProviderJourneyConversationParticipantCollection;

  // ---------------------------------------------------------------------------
  // Message State
  // ---------------------------------------------------------------------------

  /**
   * Number of messages currently represented by the aggregate.
   */
  readonly messageCount: number;

  /**
   * Indicates whether the conversation contains messages.
   */
  readonly hasMessages: boolean;

  // ---------------------------------------------------------------------------
  // Message Activity
  // ---------------------------------------------------------------------------

  /**
   * Timestamp of the most recent message activity.
   *
   * Undefined when no message activity timestamp exists.
   */
  readonly lastMessageAt: Date | undefined;

  // ---------------------------------------------------------------------------
  // Closure
  // ---------------------------------------------------------------------------

  /**
   * Timestamp at which the conversation was closed.
   *
   * Undefined when the conversation has not been closed.
   */
  readonly closedAt: Date | undefined;

  // ---------------------------------------------------------------------------
  // Audit
  // ---------------------------------------------------------------------------

  /**
   * Timestamp at which the Messaging Conversation was created.
   */
  readonly createdAt: Date;

  /**
   * Timestamp at which the Messaging Conversation was last updated.
   */
  readonly updatedAt: Date;
}

// =============================================================================
// Conversation Collection
// =============================================================================

export type ProviderJourneyConversationCollection =
  readonly ProviderJourneyConversation[];

// =============================================================================
// Conversation Identity
// =============================================================================

export interface ProviderJourneyConversationIdentity {
  /**
   * Public identifier of the Messaging Conversation.
   */
  readonly publicId: string;

  /**
   * Public identifier of the associated Journey.
   */
  readonly journeyPublicId: string;
}

// =============================================================================
// Default Export
// =============================================================================

export default ProviderJourneyConversation;
