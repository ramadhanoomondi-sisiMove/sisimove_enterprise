/**
 * Filters supported by the Role Permissions directory.
 *
 * Filtering is performed client-side.
 * GET /role-permissions does not support query filters,
 * pagination, or free-text search.
 */
export interface AdminRolePermissionFilters {
  search?: string;
}