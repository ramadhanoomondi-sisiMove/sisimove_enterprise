
// -----------------------------------------------------------------------------
// Path: src/features/provider/journey-management/models/provider-journey-message.model.ts
// -----------------------------------------------------------------------------
//
// sisiMove — Provider Journey Message Model
//
// Responsibilities:
// - represent an individual Messaging Message;
// - expose the safe public message identity;
// - expose the owning conversation public identity;
// - expose the sender public identity;
// - represent message type and lifecycle status;
// - expose message content and optional asset identity;
// - expose backend-provided message-type predicates;
// - expose backend-provided lifecycle predicates;
// - expose backend-provided payload predicates;
// - represent message lifecycle and audit timestamps.
//
// Architectural rules:
// - Messaging remains a separate bounded context.
// - Journey identity is not used as conversation identity.
// - Conversation identity is represented by conversationPublicId.
// - Sender identity is represented by senderPublicId.
// - Lifecycle predicates are supplied by the backend.
// - Payload predicates are supplied by the backend.
// - This model mirrors MessagingMessageResponse.
// - No frontend-derived lifecycle state is introduced.
//
// -----------------------------------------------------------------------------

// =============================================================================
// Individual Message
// =============================================================================

export interface ProviderJourneyMessage {
  // ---------------------------------------------------------------------------
  // Identity
  // ---------------------------------------------------------------------------

  /**
   * Public identifier of the Messaging Message.
   */
  readonly publicId: string;

  /**
   * Public identifier of the owning Messaging Conversation.
   */
  readonly conversationPublicId: string;

  /**
   * Public identifier of the member who sent the message.
   */
  readonly senderPublicId: string;

  // ---------------------------------------------------------------------------
  // Message
  // ---------------------------------------------------------------------------

  /**
   * Messaging Message type.
   */
  readonly type: string;

  /**
   * Current Messaging Message lifecycle status.
   */
  readonly status: string;

  /**
   * Message content.
   *
   * Undefined when the message does not contain textual content.
   */
  readonly content: string | undefined;

  /**
   * Public identifier of the referenced asset, when present.
   */
  readonly assetPublicId: string | undefined;

  // ---------------------------------------------------------------------------
  // Message Type Predicates
  // ---------------------------------------------------------------------------

  /**
   * Indicates whether this is a text message.
   */
  readonly isText: boolean;

  /**
   * Indicates whether this is an image message.
   */
  readonly isImage: boolean;

  /**
   * Indicates whether this is a file message.
   */
  readonly isFile: boolean;

  /**
   * Indicates whether this is a system message.
   */
  readonly isSystem: boolean;

  // ---------------------------------------------------------------------------
  // Lifecycle Predicates
  // ---------------------------------------------------------------------------

  /**
   * Indicates whether the message has been sent.
   */
  readonly isSent: boolean;

  /**
   * Indicates whether the message has been edited.
   */
  readonly isEdited: boolean;

  /**
   * Indicates whether the message has been deleted.
   */
  readonly isDeleted: boolean;

  /**
   * Indicates whether the message has been moderated.
   */
  readonly isModerated: boolean;

  /**
   * Indicates whether the message is currently usable.
   */
  readonly isUsable: boolean;

  /**
   * Indicates whether the message can currently be modified.
   */
  readonly canBeModified: boolean;

  /**
   * Indicates whether the message can currently be edited.
   */
  readonly canBeEdited: boolean;

  /**
   * Indicates whether the message can currently be deleted.
   */
  readonly canBeDeleted: boolean;

  /**
   * Indicates whether the message can currently be moderated.
   */
  readonly canBeModerated: boolean;

  // ---------------------------------------------------------------------------
  // Payload Predicates
  // ---------------------------------------------------------------------------

  /**
   * Indicates whether the message has textual content.
   */
  readonly hasContent: boolean;

  /**
   * Indicates whether the message references an asset.
   */
  readonly hasAsset: boolean;

  // ---------------------------------------------------------------------------
  // Lifecycle Timestamps
  // ---------------------------------------------------------------------------

  /**
   * Timestamp at which the message was sent.
   */
  readonly sentAt: Date;

  /**
   * Timestamp at which the message was edited.
   *
   * Undefined when the message has never been edited.
   */
  readonly editedAt: Date | undefined;

  /**
   * Timestamp at which the message was deleted.
   *
   * Undefined when the message has not been deleted.
   */
  readonly deletedAt: Date | undefined;

  /**
   * Timestamp at which the message was moderated.
   *
   * Undefined when the message has not been moderated.
   */
  readonly moderatedAt: Date | undefined;

  // ---------------------------------------------------------------------------
  // Audit Timestamps
  // ---------------------------------------------------------------------------

  /**
   * Timestamp at which the Messaging Message was created.
   */
  readonly createdAt: Date;

  /**
   * Timestamp at which the Messaging Message was last updated.
   */
  readonly updatedAt: Date;
}

// =============================================================================
// Collection
// =============================================================================

export type ProviderJourneyMessageCollection =
  readonly ProviderJourneyMessage[];

// =============================================================================
// Message Identity
// =============================================================================

export interface ProviderJourneyMessageIdentity {
  /**
   * Public identifier of the Messaging Message.
   */
  readonly publicId: string;

  /**
   * Public identifier of the owning Messaging Conversation.
   */
  readonly conversationPublicId: string;
}
