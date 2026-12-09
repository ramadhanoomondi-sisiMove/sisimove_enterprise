
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Messaging Conversation Enums
 * -----------------------------------------------------------------------------
 *
 * Frontend representations of the backend Messaging Conversation enums.
 *
 * These values must remain aligned with the backend domain contract.
 *
 * -----------------------------------------------------------------------------
 */

/**
 * Messaging Conversation type.
 */
export enum AdminMessagingConversationType {
  JOURNEY = 'JOURNEY',
  DIRECT = 'DIRECT',
}

/**
 * Messaging Conversation lifecycle status.
 */
export enum AdminMessagingConversationStatus {
  ACTIVE = 'ACTIVE',
  CLOSED = 'CLOSED',
}
