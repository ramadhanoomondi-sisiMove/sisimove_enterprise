
import {
  AdminPlatformOwnershipChangeRequestStatus,
  isAdminPlatformOwnershipTerminalStatus,
} from '../models';

import type {
  AdminPlatformOwnership,
  AdminPlatformOwnershipChangeRequest,
  AdminPlatformOwnershipStatus,
} from '../types';

/**
 * General ownership domain helpers.
 */

/**
 * Determine whether an ownership change request is pending.
 */
export function isAdminPlatformOwnershipRequestPending(
  request: AdminPlatformOwnershipChangeRequest,
): boolean {
  return (
    request.status === AdminPlatformOwnershipChangeRequestStatus.PENDING
  );
}

/**
 * Determine whether an ownership change request is approved.
 */
export function isAdminPlatformOwnershipRequestApproved(
  request: AdminPlatformOwnershipChangeRequest,
): boolean {
  return (
    request.status === AdminPlatformOwnershipChangeRequestStatus.APPROVED
  );
}

/**
 * Determine whether an ownership change request is terminal.
 *
 * APPROVED is intentionally not terminal because the protected
 * transfer workflow may still need to be completed.
 */
export function isAdminPlatformOwnershipRequestTerminal(
  request: AdminPlatformOwnershipChangeRequest,
): boolean {
  return isAdminPlatformOwnershipTerminalStatus(request.status);
}

/**
 * Determine whether a request has expired.
 */
export function isAdminPlatformOwnershipRequestExpired(
  request: AdminPlatformOwnershipChangeRequest,
  now = new Date(),
): boolean {
  if (!request.expiresAt || isAdminPlatformOwnershipRequestTerminal(request)) {
    return request.status === AdminPlatformOwnershipChangeRequestStatus.EXPIRED;
  }

  const expiryDate = new Date(request.expiresAt);

  if (Number.isNaN(expiryDate.getTime())) return false;

  return expiryDate.getTime() <= now.getTime();
}

/**
 * Calculate the remaining time before request expiry.
 *
 * Returns null when no valid expiry date is available.
 */
export function getAdminPlatformOwnershipRequestTimeRemaining(
  request: AdminPlatformOwnershipChangeRequest,
  now = new Date(),
): number | null {
  if (!request.expiresAt) return null;

  const expiryDate = new Date(request.expiresAt);

  if (Number.isNaN(expiryDate.getTime())) return null;

  return Math.max(0, expiryDate.getTime() - now.getTime());
}

/**
 * Find the currently pending change requests.
 */
export function getAdminPlatformOwnershipPendingRequests(
  ownership: AdminPlatformOwnership,
): AdminPlatformOwnershipChangeRequest[] {
  return ownership.changeRequests.filter(isAdminPlatformOwnershipRequestPending);
}

/**
 * Find approved change requests awaiting completion.
 */
export function getAdminPlatformOwnershipApprovedRequests(
  ownership: AdminPlatformOwnership,
): AdminPlatformOwnershipChangeRequest[] {
  return ownership.changeRequests.filter(isAdminPlatformOwnershipRequestApproved);
}

/**
 * Determine whether recovery is currently in progress.
 */
export function isAdminPlatformOwnershipRecoveryInProgress(
  status: AdminPlatformOwnershipStatus,
): boolean {
  return status.recoveryInProgress;
}

/**
 * Determine whether an identity is the current platform owner.
 */
export function isAdminPlatformOwnerIdentity(
  ownership: AdminPlatformOwnership | null | undefined,
  identityPublicId: string | null | undefined,
): boolean {
  if (!ownership || !identityPublicId) return false;

  return ownership.owner.ownerIdentityPublicId === identityPublicId;
}

/**
 * Get the number of pending change requests.
 */
export function getAdminPlatformOwnershipPendingRequestCount(
  ownership: AdminPlatformOwnership,
): number {
  return getAdminPlatformOwnershipPendingRequests(ownership).length;
}

/**
 * Check whether an ownership request can be cancelled.
 *
 * This is a UI eligibility helper, not backend authorization.
 */
export function canCancelAdminPlatformOwnershipRequest(
  request: AdminPlatformOwnershipChangeRequest,
  currentIdentityPublicId?: string | null,
): boolean {
  return (
    request.status === AdminPlatformOwnershipChangeRequestStatus.PENDING &&
    Boolean(currentIdentityPublicId) &&
    request.requestedByIdentityPublicId === currentIdentityPublicId
  );
}
