import { authenticatedApiClient } from '@/features/authentication/http/authenticated-api-client';

import { AdminRolePermissionMapper } from '../mappers/admin-role-permission.mapper';

import type {
  AdminRolePermissionResponse,
} from '../mappers/admin-role-permission.mapper';

import type {
  AdminRolePermission,
} from '../models/admin-role-permission.model';

import type {
  AdminRolePermissionAssignRequest,
} from '../models/admin-role-permission-assign.model';

import type {
  AdminRolePermissionRevokeRequest,
} from '../models/admin-role-permission-revoke.model';

import {
  ADMIN_ROLE_PERMISSIONS_ENDPOINTS,
} from './admin-role-permissions.endpoints';

export const adminRolePermissionsApi = {
  /**
   * Retrieve all role-permission assignments.
   *
   * The backend does not support pagination or query filters.
   * Directory search is handled client-side.
   */
  async getAll(): Promise<AdminRolePermission[]> {
    const response = await authenticatedApiClient.get<
      AdminRolePermissionResponse[]
    >(ADMIN_ROLE_PERMISSIONS_ENDPOINTS.COLLECTION);

    return AdminRolePermissionMapper.toModelList(response);
  },

  /**
   * Retrieve one role-permission assignment by its public ID.
   */
  async getByPublicId(
    rolePermissionPublicId: string,
  ): Promise<AdminRolePermission | null> {
    const response = await authenticatedApiClient.get<
      AdminRolePermissionResponse | null
    >(
      ADMIN_ROLE_PERMISSIONS_ENDPOINTS.DETAIL(rolePermissionPublicId),
    );

    return response
      ? AdminRolePermissionMapper.toModel(response)
      : null;
  },

  /**
   * Assign a permission to a role.
   */
  async assign(
    request: AdminRolePermissionAssignRequest,
  ): Promise<AdminRolePermission> {
    const response = await authenticatedApiClient.post<
      AdminRolePermissionResponse
    >(
      ADMIN_ROLE_PERMISSIONS_ENDPOINTS.ASSIGN,
      request,
    );

    return AdminRolePermissionMapper.toModel(response);
  },

  /**
   * Revoke a role-permission assignment.
   */
  async revoke(
    rolePermissionPublicId: string,
    request?: AdminRolePermissionRevokeRequest,
  ): Promise<AdminRolePermission> {
    const response = await authenticatedApiClient.patch<
      AdminRolePermissionResponse
    >(
      ADMIN_ROLE_PERMISSIONS_ENDPOINTS.REVOKE(rolePermissionPublicId),
      request,
    );

    return AdminRolePermissionMapper.toModel(response);
  },
};