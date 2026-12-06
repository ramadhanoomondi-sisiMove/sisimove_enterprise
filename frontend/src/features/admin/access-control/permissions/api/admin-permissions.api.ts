
/**
 * sisiMove Admin — Permissions API
 *
 * Authenticated HTTP adapter for Permission management.
 *
 * Responsibilities:
 * - Execute authenticated Permission API requests.
 * - Keep endpoint paths out of feature hooks and UI components.
 * - Map backend responses into AdminPermission models.
 * - Preserve the backend request and response contract.
 *
 * Non-responsibilities:
 * - Authentication session management.
 * - Permission enforcement.
 * - Permission lifecycle policy.
 * - Role-Permission assignments.
 * - React Query/cache management.
 * - Direct persistence access.
 */

import {
  authenticatedApiClient,
} from '@/features/authentication/http/authenticated-api-client';

import {
  AdminPermissionMapper,
} from '../mappers';

import type {
  AdminPermission,
} from '../models/admin-permission.model';

import type {
  AdminPermissionCreateRequest,
  AdminPermissionActivateRequest,
  AdminPermissionDeactivateRequest,
} from '../models/admin-permission-create.model';

import {
  ADMIN_PERMISSIONS_ENDPOINTS,
} from './admin-permissions.endpoints';

// =============================================================================
// API
// =============================================================================

export class AdminPermissionsApi {
  // ===========================================================================
  // Queries
  // ===========================================================================

  /**
   * GET /permissions
   *
   * Returns the complete Permission collection.
   */
  public async getPermissions(): Promise<AdminPermission[]> {
    const response =
      await authenticatedApiClient.get<AdminPermission[]>(
        ADMIN_PERMISSIONS_ENDPOINTS.COLLECTION,
      );

    return AdminPermissionMapper.fromResponses(response);
  }

  /**
   * GET /permissions/:permissionPublicId
   *
   * Returns one Permission aggregate.
   */
  public async getPermission(
    permissionPublicId: string,
  ): Promise<AdminPermission | null> {
    const response =
      await authenticatedApiClient.get<AdminPermission | null>(
        ADMIN_PERMISSIONS_ENDPOINTS.DETAIL(permissionPublicId),
      );

    return response === null
      ? null
      : AdminPermissionMapper.fromResponse(response);
  }

  // ===========================================================================
  // Commands
  // ===========================================================================

  /**
   * POST /permissions
   *
   * Creates a new Permission definition.
   */
  public async createPermission(
    request: AdminPermissionCreateRequest,
  ): Promise<AdminPermission> {
    const response =
      await authenticatedApiClient.post<AdminPermission>(
        ADMIN_PERMISSIONS_ENDPOINTS.CREATE,
        request,
      );

    return AdminPermissionMapper.fromResponse(response);
  }

  /**
   * PATCH /permissions/:permissionPublicId/activate
   *
   * Activates an existing Permission.
   */
  public async activatePermission(
    permissionPublicId: string,
    request: AdminPermissionActivateRequest,
  ): Promise<AdminPermission> {
    const response =
      await authenticatedApiClient.patch<AdminPermission>(
        ADMIN_PERMISSIONS_ENDPOINTS.ACTIVATE(permissionPublicId),
        request,
      );

    return AdminPermissionMapper.fromResponse(response);
  }

  /**
   * PATCH /permissions/:permissionPublicId/deactivate
   *
   * Deactivates an existing Permission.
   */
  public async deactivatePermission(
    permissionPublicId: string,
    request: AdminPermissionDeactivateRequest,
  ): Promise<AdminPermission> {
    const response =
      await authenticatedApiClient.patch<AdminPermission>(
        ADMIN_PERMISSIONS_ENDPOINTS.DEACTIVATE(permissionPublicId),
        request,
      );

    return AdminPermissionMapper.fromResponse(response);
  }
}

// =============================================================================
// Shared Instance
// =============================================================================

export const adminPermissionsApi = new AdminPermissionsApi();

export default adminPermissionsApi;
