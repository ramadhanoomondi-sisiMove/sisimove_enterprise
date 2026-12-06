import { authenticatedApiClient } from '@/features/authentication/http/authenticated-api-client';

import { AdminRoleMapper } from '../mappers/admin-role.mapper';

import type { AdminRoleResponse } from '../mappers/admin-role.mapper';
import type { AdminRole } from '../models/admin-role.model';
import type { AdminRoleFilters } from '../models/admin-role-filters.model';
import type { AdminRoleCreateRequest } from '../models/admin-role-create.model';

import { ADMIN_ROLES_ENDPOINTS } from './admin-roles.endpoints';

export const adminRolesApi = {
  /**
   * Retrieve roles, optionally applying supported backend filters.
   */
  async getAll(filters?: AdminRoleFilters): Promise<AdminRole[]> {
    const response = await authenticatedApiClient.get<
      AdminRoleResponse[]
    >(ADMIN_ROLES_ENDPOINTS.COLLECTION(filters));

    return AdminRoleMapper.toModelList(response);
  },

  /**
   * Retrieve one role by its public ID.
   */
  async getByPublicId(
    rolePublicId: string,
  ): Promise<AdminRole | null> {
    const response = await authenticatedApiClient.get<
      AdminRoleResponse | null
    >(ADMIN_ROLES_ENDPOINTS.DETAIL(rolePublicId));

    return response ? AdminRoleMapper.toModel(response) : null;
  },

  /**
   * Create a role.
   */
  async create(
    request: AdminRoleCreateRequest,
  ): Promise<AdminRole> {
    const response = await authenticatedApiClient.post<
      AdminRoleResponse
    >(
      ADMIN_ROLES_ENDPOINTS.CREATE,
      request,
    );

    return AdminRoleMapper.toModel(response);
  },

  /**
   * Activate a role.
   *
   * The backend generates the correlation ID.
   */
  async activate(rolePublicId: string): Promise<AdminRole> {
    const response = await authenticatedApiClient.patch<
      AdminRoleResponse
    >(
      ADMIN_ROLES_ENDPOINTS.ACTIVATE(rolePublicId),
    );

    return AdminRoleMapper.toModel(response);
  },

  /**
   * Deactivate a role.
   *
   * The backend generates the correlation ID.
   */
  async deactivate(rolePublicId: string): Promise<AdminRole> {
    const response = await authenticatedApiClient.patch<
      AdminRoleResponse
    >(
      ADMIN_ROLES_ENDPOINTS.DEACTIVATE(rolePublicId),
    );

    return AdminRoleMapper.toModel(response);
  },
};