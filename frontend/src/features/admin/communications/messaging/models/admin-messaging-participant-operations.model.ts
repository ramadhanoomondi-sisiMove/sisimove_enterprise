
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Messaging Participant Operations Model
 * -----------------------------------------------------------------------------
 *
 * Operation capabilities for Admin Messaging Conversation Participants.
 *
 * These capabilities align with the backend participant response mapper.
 *
 * -----------------------------------------------------------------------------
 */

/**
 * Available participant operations.
 */
export interface AdminMessagingParticipantOperations {
  canCreate: boolean;
  canLeave: boolean;
  canRemove: boolean;
  canReadMessages: boolean;
  canSendMessages: boolean;
}
