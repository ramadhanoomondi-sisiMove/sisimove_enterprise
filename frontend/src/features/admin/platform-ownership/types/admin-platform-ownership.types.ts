
import type { AdminPlatformOwnershipModel } from '../models';
import type { AdminPlatformOwnershipStatusModel } from '../models';

/**
 * Core ownership feature types.
 */

/**
 * Ownership resource identifier.
 */
export type AdminPlatformOwnershipPublicId = string;

/**
 * Identity public identifier used by ownership records.
 */
export type AdminPlatformOwnershipIdentityPublicId = string;

/**
 * Ownership aggregate.
 */
export type AdminPlatformOwnership = AdminPlatformOwnershipModel;

/**
 * Ownership status snapshot.
 */
export type AdminPlatformOwnershipStatus =
  AdminPlatformOwnershipStatusModel;

/**
 * Ownership metadata.
 */
export type AdminPlatformOwnershipMetadata = Record<string, unknown>;

/**
 * Ownership resource loading state.
 */
export interface AdminPlatformOwnershipLoadingState {
  isLoading: boolean;
  isFetching: boolean;
  isRefreshing: boolean;
}

/**
 * Ownership resource error state.
 */
export interface AdminPlatformOwnershipErrorState {
  hasError: boolean;
  error: Error | null;
}

/**
 * Combined ownership resource state.
 */
export interface AdminPlatformOwnershipResourceState
  extends AdminPlatformOwnershipLoadingState,
    AdminPlatformOwnershipErrorState {
  data: AdminPlatformOwnership | null;
}
