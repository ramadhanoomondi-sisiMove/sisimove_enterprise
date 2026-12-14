
import type {
  AdminPlatformOwnershipChangeRequestStatus,
} from './enums';

/**
 * sisiMove — Admin Platform Ownership Change Request Model
 *
 * Represents a protected request to change the designated
 * Platform Owner.
 *
 * Approval alone does not complete an ownership transfer.
 */

export interface AdminPlatformOwnershipChangeRequestModel {
  /** Public identifier of the ownership change request. */
  publicId: string;

  /** Owner identity captured when the request was created. */
  currentOwnerIdentityPublicId: string;

  /** Proposed replacement owner identity. */
  proposedOwnerIdentityPublicId: string;

  /** Identity that initiated the request. */
  requestedByIdentityPublicId: string;

  /** Explanation supplied for the requested ownership change. */
  reason: string;

  /** Additional structured request information. */
  metadata?: Record<string, unknown>;

  /** Current lifecycle status. */
  status: AdminPlatformOwnershipChangeRequestStatus;

  /** Identity that reviewed the request, when reviewed. */
  reviewedByIdentityPublicId?: string;

  /** Review timestamp in ISO 8601 format. */
  reviewedAt?: string;

  /** Explanation recorded when the request was rejected. */
  rejectionReason?: string;

  /** Expiration timestamp in ISO 8601 format. */
  expiresAt?: string;

  /** Completion timestamp in ISO 8601 format. */
  completedAt?: string;

  /** Request creation timestamp in ISO 8601 format. */
  createdAt: string;

  /** Request last-update timestamp in ISO 8601 format. */
  updatedAt: string;
}
