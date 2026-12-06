export interface AdminRolePermissionAssignRequest {
  readonly roleId: string;
  readonly permissionId: string;
  readonly assignedAt?: string;
  readonly correlationId?: string;
  readonly causationId?: string;
}