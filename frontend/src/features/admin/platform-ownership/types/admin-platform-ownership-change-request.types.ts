
import type { AdminPlatformOwnershipChangeRequestModel } from '../models';
import type { AdminPlatformOwnershipChangeRequestStatus } from '../models';

/**
 * Ownership change request domain types.
 */

export type AdminPlatformOwnershipChangeRequest =
  AdminPlatformOwnershipChangeRequestModel;

/**
 * Ownership change request status.
 */
export type AdminPlatformOwnershipChangeRequestState =
  AdminPlatformOwnershipChangeRequestStatus;

/**
 * Change request summary for administrative lists.
 */
export interface AdminPlatformOwnershipChangeRequestSummary {
  publicId: string;
  currentOwnerIdentityPublicId: string;
  proposedOwnerIdentityPublicId: string;
  requestedByIdentityPublicId: string;
  status: AdminPlatformOwnershipChangeRequestStatus;
  reason: string;
  createdAt: string;
  expiresAt?: string;
}

/**
 * Change request review information.
 */
export interface AdminPlatformOwnershipChangeRequestReview {
  reviewedByIdentityPublicId: string;
  reviewedAt: string;
  rejectionReason?: string;
}
