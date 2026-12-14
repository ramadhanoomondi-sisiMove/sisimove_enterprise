
/**
 * sisiMove — Admin Platform Ownership Status Model
 *
 * Represents the ownership status and aggregate statistics
 * returned by the backend ownership status query.
 */

export interface AdminPlatformOwnershipStatusModel {
  /** Public identifier of the Platform Owner record. */
  platformOwnerPublicId: string;

  /** Identity public identifier of the designated owner. */
  ownerIdentityPublicId: string;

  /** Owner appointment timestamp in ISO 8601 format. */
  appointedAt: string;

  /** Current ownership aggregate version. */
  version: number;

  /** Total number of ownership change requests. */
  totalChangeRequests: number;

  /** Number of pending ownership change requests. */
  pendingChangeRequests: number;

  /** Number of approved ownership change requests. */
  approvedChangeRequests: number;

  /** Total number of recorded ownership audit events. */
  totalAuditEvents: number;

  /** Indicates whether ownership recovery is in progress. */
  recoveryInProgress: boolean;
}
