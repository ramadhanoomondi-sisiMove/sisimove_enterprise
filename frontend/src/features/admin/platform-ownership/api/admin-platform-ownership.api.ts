
/**
 * sisiMove — Admin Platform Ownership API
 *
 * Main API adapter for the Admin Platform Ownership feature.
 *
 * Responsibilities:
 * - Retrieve the ownership aggregate.
 * - Initialize platform ownership.
 * - Coordinate owner, status, request and audit adapters.
 * - Initiate and complete protected ownership recovery.
 *
 * This adapter does not implement authentication or HTTP transport.
 */

import { authenticatedApiClient } from '@/features/authentication/http/authenticated-api-client';

import type { RequestOptions } from '@/foundation/http';

import type {
  AdminPlatformOwnershipModel,
  AdminPlatformOwnerModel,
} from '../models';

import type {
  AdminPlatformOwnershipInitiateRecoveryRequest,
  AdminPlatformOwnershipCompleteRecoveryRequest,
} from '../types';

import {
  mapAdminPlatformOwnership,
  mapAdminPlatformOwner,
} from '../mappers';

import { ADMIN_PLATFORM_OWNERSHIP_ENDPOINTS } from './admin-platform-ownership.endpoints';

import { adminPlatformOwnerApi } from './admin-platform-owner.api';

import { adminPlatformOwnershipStatusApi } from './admin-platform-ownership-status.api';

import { adminPlatformOwnershipChangeRequestsApi } from './admin-platform-ownership-change-requests.api';

import { adminPlatformOwnershipAuditEventsApi } from './admin-platform-ownership-audit-events.api';

export class AdminPlatformOwnershipApi {
  /**
   * Resource adapters composed by the main ownership API.
   */
  public readonly owner = adminPlatformOwnerApi;

  public readonly status = adminPlatformOwnershipStatusApi;

  public readonly changeRequests =
    adminPlatformOwnershipChangeRequestsApi;

  public readonly auditEvents =
    adminPlatformOwnershipAuditEventsApi;

  /**
   * Retrieve the complete ownership aggregate.
   */
  public async getOwnership(
    options: RequestOptions = {},
  ): Promise<AdminPlatformOwnershipModel> {
    const response =
      await authenticatedApiClient.get<AdminPlatformOwnershipModel>(
        ADMIN_PLATFORM_OWNERSHIP_ENDPOINTS.ROOT,
        options,
      );

    return mapAdminPlatformOwnership(response);
  }

  /**
   * Initialize platform ownership.
   *
   * The initial owner is resolved by protected backend configuration.
   * No owner identity is accepted from the frontend.
   */
  public async initializeOwnership(
    options: RequestOptions = {},
  ): Promise<AdminPlatformOwnerModel> {
    const response =
      await authenticatedApiClient.post<AdminPlatformOwnerModel>(
        ADMIN_PLATFORM_OWNERSHIP_ENDPOINTS.INITIALIZE,
        {},
        options,
      );

    return mapAdminPlatformOwner(response);
  }

  /**
   * Initiate protected ownership recovery.
   */
  public async initiateRecovery(
    payload: AdminPlatformOwnershipInitiateRecoveryRequest,
    options: RequestOptions = {},
  ): Promise<void> {
    await authenticatedApiClient.post<void>(
      ADMIN_PLATFORM_OWNERSHIP_ENDPOINTS.INITIATE_RECOVERY,
      payload,
      options,
    );
  }

  /**
   * Complete protected ownership recovery.
   */
  public async completeRecovery(
    payload: AdminPlatformOwnershipCompleteRecoveryRequest,
    options: RequestOptions = {},
  ): Promise<AdminPlatformOwnershipModel> {
    const response =
      await authenticatedApiClient.post<AdminPlatformOwnershipModel>(
        ADMIN_PLATFORM_OWNERSHIP_ENDPOINTS.COMPLETE_RECOVERY,
        payload,
        options,
      );

    return mapAdminPlatformOwnership(response);
  }
}

export const adminPlatformOwnershipApi =
  new AdminPlatformOwnershipApi();
