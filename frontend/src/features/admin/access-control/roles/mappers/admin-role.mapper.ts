import type { AdminRole } from '../models/admin-role.model';

/**
 * Backend RoleResponse shape.
 *
 * Dates are serialized as ISO strings in the API response.
 */
export interface AdminRoleResponse {
  publicId: string;
  code: string;
  name: string;
  description?: string;
  displayOrder: number;
  isSystem: boolean;
  isActive: boolean;
  canBeAssigned: boolean;
  createdAt: string;
  updatedAt: string;
}

export class AdminRoleMapper {
  static toModel(response: AdminRoleResponse): AdminRole {
    return {
      publicId: response.publicId,
      code: response.code,
      name: response.name,
      description: response.description,
      displayOrder: response.displayOrder,
      isSystem: response.isSystem,
      isActive: response.isActive,
      canBeAssigned: response.canBeAssigned,
      createdAt: response.createdAt,
      updatedAt: response.updatedAt,
    };
  }

  static toModelList(responses: AdminRoleResponse[]): AdminRole[] {
    return responses.map((response) => this.toModel(response));
  }
}