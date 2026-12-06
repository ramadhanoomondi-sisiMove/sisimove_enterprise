
// =============================================================================
// Admin Recoveries — API Adapter
// =============================================================================
//
// Authenticated HTTP adapter for Recovery management.
//
// Responsibilities:
// - Retrieve the recovery directory.
// - Retrieve an individual recovery.
// - Create a recovery.
// - Complete a recovery.
// - Cancel a recovery.
// - Expire a recovery.
// - Map backend responses into frontend models.
//
// Architectural boundaries:
// - Uses authenticatedApiClient for protected requests.
// - Does not access authSessionStorage directly.
// - Does not implement authentication or token handling.
// - Does not implement local filtering or pagination.
// - Does not calculate recovery lifecycle state.
// - Does not expose internal persistence identifiers.
// - Does not send identityPublicId during recovery creation.
//
// Backend filtering:
// The current GetRecoveriesQuery does not accept filter or pagination
// parameters. Directory filtering and pagination must be performed locally.
//
// =============================================================================

import {
  authenticatedApiClient,
} from '@/features/authentication/http/authenticated-api-client';

import type {
  RequestOptions,
} from '@/foundation/http';

import {
  ADMIN_RECOVERIES_ENDPOINTS,
} from './admin-recoveries.endpoints';

import {
  mapAdminRecovery,
  mapAdminRecoveries,
} from '../mappers/admin-recovery.mapper';

import type {
  AdminRecovery,
  AdminRecoveryList,
} from '../models/admin-recovery.model';

import type {
  AdminRecoveryApiResponse,
} from '../mappers/admin-recovery.mapper';

import type {
  AdminCreateRecoveryRequest,
  AdminCompleteRecoveryRequest,
  AdminCancelRecoveryRequest,
  AdminExpireRecoveryRequest,
} from '../models/admin-recovery-operations.model';

// =============================================================================
// API Adapter
// =============================================================================

class AdminRecoveriesApi {
  // ===========================================================================
  // Directory
  // ===========================================================================

  /**
   * Retrieve all recoveries visible to the authenticated administrator.
   *
   * Filtering, sorting, and pagination are handled by the frontend.
   */
  public async getRecoveries(
    options: RequestOptions = {},
  ): Promise<AdminRecoveryList> {
    const response =
      await authenticatedApiClient.get<AdminRecoveryApiResponse[]>(
        ADMIN_RECOVERIES_ENDPOINTS.LIST,
        options,
      );

    return mapAdminRecoveries(response);
  }

  // ===========================================================================
  // Individual Recovery
  // ===========================================================================

  /**
   * Retrieve a single recovery using its public identifier.
   *
   * The backend remains responsible for authorization and ownership checks.
   */
  public async getRecovery(
    recoveryPublicId: string,
    options: RequestOptions = {},
  ): Promise<AdminRecovery | null> {
    const response =
      await authenticatedApiClient.get<AdminRecoveryApiResponse | null>(
        ADMIN_RECOVERIES_ENDPOINTS.DETAIL(recoveryPublicId),
        options,
      );

    if (response === null) {
      return null;
    }

    return mapAdminRecovery(response);
  }

  // ===========================================================================
  // Create Recovery
  // ===========================================================================

  /**
   * Create a recovery for the authenticated identity.
   *
   * Identity is derived by the backend from the authenticated session.
   * Do not include identityPublicId in the request payload.
   */
  public async createRecovery(
    payload: AdminCreateRecoveryRequest,
    options: RequestOptions = {},
  ): Promise<AdminRecovery> {
    const response =
      await authenticatedApiClient.post<AdminRecoveryApiResponse>(
        ADMIN_RECOVERIES_ENDPOINTS.CREATE,
        payload,
        options,
      );

    return mapAdminRecovery(response);
  }

  // ===========================================================================
  // Complete Recovery
  // ===========================================================================

  /**
   * Complete an existing recovery.
   */
  public async completeRecovery(
    recoveryPublicId: string,
    payload: AdminCompleteRecoveryRequest,
    options: RequestOptions = {},
  ): Promise<AdminRecovery> {
    const response =
      await authenticatedApiClient.patch<AdminRecoveryApiResponse>(
        ADMIN_RECOVERIES_ENDPOINTS.COMPLETE(recoveryPublicId),
        payload,
        options,
      );

    return mapAdminRecovery(response);
  }

  // ===========================================================================
  // Cancel Recovery
  // ===========================================================================

  /**
   * Cancel an existing recovery.
   */
  public async cancelRecovery(
    recoveryPublicId: string,
    payload: AdminCancelRecoveryRequest,
    options: RequestOptions = {},
  ): Promise<AdminRecovery> {
    const response =
      await authenticatedApiClient.patch<AdminRecoveryApiResponse>(
        ADMIN_RECOVERIES_ENDPOINTS.CANCEL(recoveryPublicId),
        payload,
        options,
      );

    return mapAdminRecovery(response);
  }

  // ===========================================================================
  // Expire Recovery
  // ===========================================================================

  /**
   * Evaluate and expire an existing recovery.
   *
   * referenceDate is the evaluation timestamp. It is not expiresAt.
   */
  public async expireRecovery(
    recoveryPublicId: string,
    payload: AdminExpireRecoveryRequest,
    options: RequestOptions = {},
  ): Promise<AdminRecovery> {
    const response =
      await authenticatedApiClient.patch<AdminRecoveryApiResponse>(
        ADMIN_RECOVERIES_ENDPOINTS.EXPIRE(recoveryPublicId),
        payload,
        options,
      );

    return mapAdminRecovery(response);
  }
}

// =============================================================================
// Shared API Instance
// =============================================================================

/**
 * Shared Recovery API adapter.
 *
 * Feature hooks should import this instance rather than constructing
 * their own API adapter.
 */
export const adminRecoveriesApi = new AdminRecoveriesApi();
