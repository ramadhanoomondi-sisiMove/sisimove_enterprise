
/**
 * sisiMove — Admin Platform Ownership API
 *
 * Main API adapter for the Admin Platform Ownership feature.
 *
 * Responsibilities:
 * - Retrieve the ownership aggregate.
 * - Coordinate owner, status, change-request and audit adapters.
 *
 * Security boundaries:
 * - Does not initialize or replace the Platform Owner.
 * - Does not initiate or complete ownership recovery.
 * - Does not implement authentication or HTTP transport.
 * - Delegates HTTP requests to the authenticated API client.
 */

import { authenticatedApiClient } from '@/features/authentication/http/authenticated-api-client';

import type { RequestOptions } from '@/foundation/http';

import type {
  AdminPlatformOwnershipModel,
} from '../models';

import {
  mapAdminPlatformOwnership,
} from '../mappers';

import {
  ADMIN_PLATFORM_OWNERSHIP_ENDPOINTS,
} from './admin-platform-ownership.endpoints';

import {
  adminPlatformOwnerApi,
} from './admin-platform-owner.api';

import {
  adminPlatformOwnershipStatusApi,
} from './admin-platform-ownership-status.api';

import {
  adminPlatformOwnershipChangeRequestsApi,
} from './admin-platform-ownership-change-requests.api';

import {
  adminPlatformOwnershipAuditEventsApi,
} from './admin-platform-ownership-audit-events.api';

// =============================================================================
// API
// =============================================================================

export class AdminPlatformOwnershipApi {
  /**
   * Platform Owner verification adapter.
   */
  public readonly owner = adminPlatformOwnerApi;

  /**
   * Platform Ownership status adapter.
   */
  public readonly status = adminPlatformOwnershipStatusApi;

  /**
   * Ownership change-request adapter.
   */
  public readonly changeRequests =
    adminPlatformOwnershipChangeRequestsApi;

  /**
   * Ownership audit-event adapter.
   */
  public readonly auditEvents =
    adminPlatformOwnershipAuditEventsApi;

  // ===========================================================================
  // Ownership Aggregate
  // ===========================================================================

  /**
   * Retrieve the complete platform ownership aggregate.
   *
   * GET /platform-ownership
   *
   * Requires the backend's Platform Owner verification
   * and platform-ownership read permission.
   */
  public async getOwnership(
    options: RequestOptions = {},
  ): Promise<AdminPlatformOwnershipModel> {
    const response =
      await authenticatedApiClient.get<AdminPlatformOwnershipModel>(
        ADMIN_PLATFORM_OWNERSHIP_ENDPOINTS.OWNERSHIP.ROOT,
        options,
      );

    return mapAdminPlatformOwnership(response);
  }
}

// =============================================================================
// Singleton
// =============================================================================

export const adminPlatformOwnershipApi =
  new AdminPlatformOwnershipApi();
