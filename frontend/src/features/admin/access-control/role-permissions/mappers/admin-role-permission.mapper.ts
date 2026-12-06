import type {
  AdminRolePermission,
} from '../models/admin-role-permission.model';

/**
 * Backend RolePermissionResponse shape.
 *
 * Dates are serialized as ISO strings in the API response.
 */
export interface AdminRolePermissionResponse {
  publicId: string;
  rolePublicId: string;
  permissionPublicId: string;
  createdAt: string;
  updatedAt: string;
}

export class AdminRolePermissionMapper {
  static toModel(
    response: AdminRolePermissionResponse,
  ): AdminRolePermission {
    return {
      publicId: response.publicId,
      rolePublicId: response.rolePublicId,
      permissionPublicId: response.permissionPublicId,
      createdAt: response.createdAt,
      updatedAt: response.updatedAt,
    };
  }

  static toModelList(
    responses: AdminRolePermissionResponse[],
  ): AdminRolePermission[] {
    return responses.map((response) => this.toModel(response));
  }
}