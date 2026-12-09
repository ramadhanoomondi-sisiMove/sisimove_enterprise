
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Messaging Message Operations Model
 * -----------------------------------------------------------------------------
 *
 * Operation capabilities for Admin Messaging Messages.
 *
 * These capabilities align with the backend message response mapper.
 *
 * -----------------------------------------------------------------------------
 */

/**
 * Available message operations.
 */
export interface AdminMessagingMessageOperations {
  canCreate: boolean;
  canRead: boolean;
  canModify: boolean;
  canEdit: boolean;
  canDelete: boolean;
  canModerate: boolean;
}
