
import type { AdminPlatformOwnershipMetadata } from './admin-platform-ownership.types';

/**
 * Request payloads for platform ownership operations.
 */

/**
 * Initialize platform ownership.
 *
 * The initial owner is supplied by protected deployment configuration.
 * The frontend does not submit an owner identity here.
 */
export type AdminPlatformOwnershipInitializeRequest = Record<string, never>;

/**
 * Request an ownership change.
 */
export interface AdminPlatformOwnershipChangeRequestPayload {
  proposedOwnerIdentityPublicId: string;
  reason: string;
  expiresAt?: string;
  metadata?: AdminPlatformOwnershipMetadata;
  causationId?: string;
}

/**
 * Approve an ownership change request.
 *
 * The request public ID is supplied through the route.
 * The actor is derived from the authenticated session.
 */
export type AdminPlatformOwnershipApproveRequest = Record<string, never>;

/**
 * Reject an ownership change request.
 */
export interface AdminPlatformOwnershipRejectRequest {
  rejectionReason: string;
  causationId?: string;
}

/**
 * Cancel an ownership change request.
 */
export interface AdminPlatformOwnershipCancelRequest {
  cancellationReason: string;
  causationId?: string;
}

/**
 * Complete an approved ownership transfer.
 *
 * This belongs to the exceptional protected transfer workflow.
 */
export interface AdminPlatformOwnershipCompleteTransferRequest {
  reason: string;
  causationId?: string;
}

/**
 * Initiate ownership recovery.
 */
export interface AdminPlatformOwnershipInitiateRecoveryRequest {
  reason: string;
  metadata?: AdminPlatformOwnershipMetadata;
  causationId?: string;
}

/**
 * Complete ownership recovery.
 */
export interface AdminPlatformOwnershipCompleteRecoveryRequest {
  recoveredOwnerIdentityPublicId: string;
  reason: string;
  metadata?: AdminPlatformOwnershipMetadata;
  causationId?: string;
}
