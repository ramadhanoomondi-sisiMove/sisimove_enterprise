// -----------------------------------------------------------------------------
// Path: src/features/provider/journey-management/models/provider-journey-message.model.ts
// -----------------------------------------------------------------------------
//
// sisiMove — Provider Journey Message Model
//
// Responsibilities:
// - represent an individual Messaging Message;
// - expose the safe public message identity;
// - expose conversation and sender public identities;
// - represent message type and lifecycle status;
// - expose message content and optional asset identity;
// - expose backend-provided message-type predicates;
// - expose backend-provided lifecycle predicates;
// - expose message payload predicates;
// - represent message lifecycle and audit timestamps.
//
// Architectural rules:
// - Messaging remains a separate bounded context.
// - Journey identity is not used as conversation identity.
// - Lifecycle predicates are supplied by the backend.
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

  readonly publicId: string;

  readonly conversationPublicId: string;

  readonly senderPublicId: string;

  // ---------------------------------------------------------------------------
  // Message
  // ---------------------------------------------------------------------------

  readonly type: string;

  readonly status: string;

  readonly content: string | undefined;

  readonly assetPublicId: string | undefined;

  // ---------------------------------------------------------------------------
  // Message Type Predicates
  // ---------------------------------------------------------------------------

  readonly isText: boolean;

  readonly isImage: boolean;

  readonly isFile: boolean;

  readonly isSystem: boolean;

  // ---------------------------------------------------------------------------
  // Lifecycle Predicates
  // ---------------------------------------------------------------------------

  readonly isSent: boolean;

  readonly isEdited: boolean;

  readonly isDeleted: boolean;

  readonly isModerated: boolean;

  readonly isUsable: boolean;

  readonly canBeModified: boolean;

  readonly canBeEdited: boolean;

  readonly canBeDeleted: boolean;

  readonly canBeModerated: boolean;

  // ---------------------------------------------------------------------------
  // Payload Predicates
  // ---------------------------------------------------------------------------

  readonly hasContent: boolean;

  readonly hasAsset: boolean;

  // ---------------------------------------------------------------------------
  // Lifecycle Timestamps
  // ---------------------------------------------------------------------------

  readonly sentAt: Date;

  readonly editedAt: Date | undefined;

  readonly deletedAt: Date | undefined;

  readonly moderatedAt: Date | undefined;

  // ---------------------------------------------------------------------------
  // Audit Timestamps
  // ---------------------------------------------------------------------------

  readonly createdAt: Date;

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
  readonly publicId: string;

  readonly conversationPublicId: string;
}