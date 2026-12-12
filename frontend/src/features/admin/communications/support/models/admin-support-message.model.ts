// -----------------------------------------------------------------------------
// sisiMove — Admin Support Message Model
// -----------------------------------------------------------------------------

// =============================================================================
// Model
// =============================================================================

export interface AdminSupportMessage {
  // Identity

  readonly publicId: string;
  readonly senderPublicId: string;

  // Message

  /**
   * Message type returned by the backend.
   *
   * Keep this as string until the exact backend message-type enum
   * members have been confirmed.
   */
  readonly type: string;

  readonly content: string | undefined;
  readonly assetId: string | undefined;

  // Message Lifecycle

  readonly sentAt: Date;
  readonly editedAt: Date | undefined;
  readonly deletedAt: Date | undefined;
  readonly isEdited: boolean;
  readonly isDeleted: boolean;

  // Audit

  readonly createdAt: Date;
  readonly updatedAt: Date;
}