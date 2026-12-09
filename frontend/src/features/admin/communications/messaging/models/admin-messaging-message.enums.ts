
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Messaging Message Enums
 * -----------------------------------------------------------------------------
 *
 * Frontend representations of the backend Messaging Message enums.
 *
 * These values must remain aligned with the backend domain contract.
 *
 * -----------------------------------------------------------------------------
 */

/**
 * Type of content carried by a Messaging Message.
 */
export enum AdminMessagingMessageType {
  TEXT = 'TEXT',
  IMAGE = 'IMAGE',
  FILE = 'FILE',
  SYSTEM = 'SYSTEM',
}

/**
 * Lifecycle status of a Messaging Message.
 */
export enum AdminMessagingMessageStatus {
  SENT = 'SENT',
  EDITED = 'EDITED',
  DELETED = 'DELETED',
  MODERATED = 'MODERATED',
}
