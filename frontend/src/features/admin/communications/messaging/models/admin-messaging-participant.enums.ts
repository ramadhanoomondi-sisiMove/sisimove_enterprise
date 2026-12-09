
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Messaging Participant Enums
 * -----------------------------------------------------------------------------
 *
 * Frontend representations of the backend Messaging Participant enums.
 *
 * These values must remain aligned with the backend domain contract.
 *
 * -----------------------------------------------------------------------------
 */

/**
 * Role assigned to a participant in a Messaging Conversation.
 */
export enum AdminMessagingParticipantRole {
  PROVIDER = 'PROVIDER',
  PASSENGER = 'PASSENGER',
}

/**
 * Messaging Conversation Participant lifecycle status.
 */
export enum AdminMessagingParticipantStatus {
  ACTIVE = 'ACTIVE',
  LEFT = 'LEFT',
  REMOVED = 'REMOVED',
}
